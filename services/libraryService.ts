
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import {
    Book,
    BookCategory,
    BookCopy,
    BookCopyStatus,
    BookIssue,
    IssueStatus,
    LibraryMember,
    MembershipStatus,
    LibraryAnalyticsData,
    BookListResponse,
    Student,
    User,
} from '../types';
import * as studentService from './studentService';
import * as hrService from './hrService';

// --- MOCK DATABASE & DATA GENERATION ---

let mockCategories: BookCategory[] = [];
let mockBooks: Book[] = [];
let mockBookCopies: BookCopy[] = [];
let mockMembers: LibraryMember[] = [];
let mockIssues: BookIssue[] = [];

const populateInitialData = async () => {
    if (mockBooks.length > 0) return; // Already populated

    // 1. Create Categories
    mockCategories = [
        { id: 'cat-1', name: 'Science Fiction' },
        { id: 'cat-2', name: 'History' },
        { id: 'cat-3', name: 'Mathematics' },
        { id: 'cat-4', name: 'Computer Science' },
        { id: 'cat-5', name: 'Literature' },
    ];

    // 2. Create Books and Copies
    for (let i = 1; i <= 50; i++) {
        const category = faker.helpers.arrayElement(mockCategories);
        const totalCopies = faker.number.int({ min: 2, max: 10 });
        const book: Book = {
            id: `book-${i}`,
            isbn: faker.commerce.isbn(),
            title: faker.lorem.words(3).split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
            authors: [`${faker.person.firstName()} ${faker.person.lastName()}`],
            publisher: faker.company.name(),
            publicationYear: faker.date.past({ years: 20 }).getFullYear(),
            categoryId: category.id,
            categoryName: category.name,
            description: faker.lorem.paragraph(),
            coverImageUrl: `https://picsum.photos/seed/book${i}/200/300`,
            totalCopies: totalCopies,
            availableCopies: totalCopies, // Initially all available
        };
        mockBooks.push(book);

        for (let j = 1; j <= totalCopies; j++) {
            mockBookCopies.push({
                id: `copy-${i}-${j}`,
                bookId: book.id,
                barcode: `${String(i).padStart(5, '0')}${String(j).padStart(3, '0')}`,
                status: BookCopyStatus.AVAILABLE,
                condition: faker.helpers.arrayElement(['new', 'good', 'fair']),
            });
        }
    }

    // 3. Create Library Members from Students and Staff
    const students = (await studentService.getStudents(1, 50)).students;
    const staff = (await hrService.getStaffDirectory()).slice(0, 10);

    students.forEach((s, i) => {
        mockMembers.push({
            id: `mem-stu-${s.studentId}`,
            userId: s.userId,
            user: s,
            memberType: 'student',
            libraryCardNumber: `S${String(s.rollNumber).padStart(4, '0')}`,
            maxBooksAllowed: 3,
            status: MembershipStatus.ACTIVE,
            currentIssues: [],
        });
    });

    staff.forEach((s, i) => {
        mockMembers.push({
            id: `mem-staff-${s.id}`,
            userId: s.userId,
            user: s.user as User,
            memberType: 'teacher',
            libraryCardNumber: `T${s.employeeCode.split('-')[2]}`,
            maxBooksAllowed: 5,
            status: MembershipStatus.ACTIVE,
            currentIssues: [],
        });
    });

    // 4. Create some initial Book Issues
    for (let i = 0; i < 20; i++) {
        const member = faker.helpers.arrayElement(mockMembers);
        const availableCopy = faker.helpers.arrayElement(mockBookCopies.filter(c => c.status === BookCopyStatus.AVAILABLE));
        
        if (member && availableCopy && member.currentIssues.length < member.maxBooksAllowed) {
            const issueDate = faker.date.recent({ days: 20 });
            const dueDate = new Date(issueDate);
            dueDate.setDate(dueDate.getDate() + 14);
            
            const isOverdue = new Date() > dueDate;

            const issue: BookIssue = {
                id: `issue-${i}`,
                bookCopyId: availableCopy.id,
                memberId: member.id,
                issueDate: issueDate.toISOString().split('T')[0],
                dueDate: dueDate.toISOString().split('T')[0],
                returnDate: null,
                status: isOverdue ? IssueStatus.OVERDUE : IssueStatus.ISSUED,
                fineAmount: isOverdue ? faker.number.int({min: 10, max: 50}) : 0,
            };

            mockIssues.push(issue);
            member.currentIssues.push(issue);
            
            const copyIndex = mockBookCopies.findIndex(c => c.id === availableCopy.id);
            mockBookCopies[copyIndex].status = BookCopyStatus.ISSUED;

            const bookIndex = mockBooks.findIndex(b => b.id === availableCopy.bookId);
            mockBooks[bookIndex].availableCopies--;
        }
    }
};

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getBooks = async (
    page = 1,
    limit = 12,
    filters: { categoryId?: string; search?: string; availability?: 'available' | 'all' } = {},
): Promise<BookListResponse> => {
    await populateInitialData();
    await delay(700);

    let filteredBooks = [...mockBooks];

    if (filters.categoryId) {
        filteredBooks = filteredBooks.filter(b => b.categoryId === filters.categoryId);
    }
    if (filters.availability === 'available') {
        filteredBooks = filteredBooks.filter(b => b.availableCopies > 0);
    }
    if (filters.search) {
        const term = filters.search.toLowerCase();
        filteredBooks = filteredBooks.filter(b => 
            b.title.toLowerCase().includes(term) ||
            b.authors.some(a => a.toLowerCase().includes(term))
        );
    }

    const total = filteredBooks.length;
    const totalPages = Math.ceil(total / limit);
    const paginatedBooks = filteredBooks.slice((page - 1) * limit, page * limit);

    return { books: paginatedBooks, total, page, totalPages };
};

export const getBookById = async (bookId: string): Promise<(Book & { copies: BookCopy[], issues: BookIssue[] }) | null> => {
    await populateInitialData();
    await delay(400);
    const book = mockBooks.find(b => b.id === bookId);
    if (!book) return null;

    const copies = mockBookCopies.filter(c => c.bookId === bookId);
    const copyIds = copies.map(c => c.id);
    const issues = mockIssues.filter(i => copyIds.includes(i.bookCopyId)).sort((a,b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime());

    return { ...book, copies, issues };
};

export const getMemberByCardNumber = async (cardNumber: string): Promise<LibraryMember | null> => {
    await populateInitialData();
    await delay(500);
    const member = mockMembers.find(m => m.libraryCardNumber.toLowerCase() === cardNumber.toLowerCase());
    return member || null;
}

export const getBookByBarcode = async (barcode: string): Promise<{ book: Book, copy: BookCopy } | null> => {
    await populateInitialData();
    await delay(500);
    const copy = mockBookCopies.find(c => c.barcode === barcode);
    if (!copy) return null;
    const book = mockBooks.find(b => b.id === copy.bookId);
    if (!book) return null;
    return { book, copy };
}

export const issueBook = async (copyId: string, memberId: string): Promise<{ success: boolean; message: string; issue?: BookIssue }> => {
    await populateInitialData();
    await delay(1000);
    
    const member = mockMembers.find(m => m.id === memberId);
    const copy = mockBookCopies.find(c => c.id === copyId);

    if (!member) return { success: false, message: "Member not found." };
    if (!copy) return { success: false, message: "Book copy not found." };
    if (member.status !== MembershipStatus.ACTIVE) return { success: false, message: "Member account is not active." };
    if (member.currentIssues.filter(i => i.status !== IssueStatus.RETURNED).length >= member.maxBooksAllowed) return { success: false, message: "Member has reached the borrowing limit." };
    if (copy.status !== BookCopyStatus.AVAILABLE) return { success: false, message: "Book is not available for issue." };

    const issueDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(issueDate.getDate() + 14);

    const newIssue: BookIssue = {
        id: `issue-${mockIssues.length + 1}`,
        bookCopyId: copy.id,
        memberId: member.id,
        issueDate: issueDate.toISOString().split('T')[0],
        dueDate: dueDate.toISOString().split('T')[0],
        returnDate: null,
        status: IssueStatus.ISSUED,
        fineAmount: 0,
    };
    
    mockIssues.push(newIssue);
    
    const memberIndex = mockMembers.findIndex(m => m.id === memberId);
    mockMembers[memberIndex].currentIssues.push(newIssue);

    const copyIndex = mockBookCopies.findIndex(c => c.id === copyId);
    mockBookCopies[copyIndex].status = BookCopyStatus.ISSUED;

    const bookIndex = mockBooks.findIndex(b => b.id === copy.bookId);
    mockBooks[bookIndex].availableCopies--;

    return { success: true, message: "Book issued successfully.", issue: newIssue };
}

export const returnBook = async (copyId: string): Promise<{ success: boolean; message: string; fine: number }> => {
    await populateInitialData();
    await delay(1000);

    const copy = mockBookCopies.find(c => c.id === copyId);
    if (!copy) return { success: false, message: "Book copy not found.", fine: 0 };
    if (copy.status !== BookCopyStatus.ISSUED) return { success: false, message: "Book is not currently issued.", fine: 0 };

    const issue = mockIssues.find(i => i.bookCopyId === copyId && i.status !== IssueStatus.RETURNED);
    if (!issue) return { success: false, message: "Issue record not found.", fine: 0 };

    const today = new Date();
    const dueDate = new Date(issue.dueDate);
    let fine = 0;
    if (today > dueDate) {
        const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 3600 * 24));
        fine = daysOverdue * 2; // Assuming Rs. 2 per day
    }

    const issueIndex = mockIssues.findIndex(i => i.id === issue.id);
    mockIssues[issueIndex].returnDate = today.toISOString().split('T')[0];
    mockIssues[issueIndex].status = IssueStatus.RETURNED;
    mockIssues[issueIndex].fineAmount = fine;
    
    const memberIndex = mockMembers.findIndex(m => m.id === issue.memberId);
    const memberIssueIndex = mockMembers[memberIndex].currentIssues.findIndex(i => i.id === issue.id);
    mockMembers[memberIndex].currentIssues.splice(memberIssueIndex, 1);

    const copyIndex = mockBookCopies.findIndex(c => c.id === copyId);
    mockBookCopies[copyIndex].status = BookCopyStatus.AVAILABLE;

    const bookIndex = mockBooks.findIndex(b => b.id === copy.bookId);
    mockBooks[bookIndex].availableCopies++;

    return { success: true, message: `Book returned. ${fine > 0 ? `Overdue fine: ₹${fine}` : ''}`, fine };
}

export const getLibrarianAnalytics = async (): Promise<LibraryAnalyticsData> => {
    await populateInitialData();
    await delay(1200);

    const issueCounts = mockIssues.reduce((acc, issue) => {
        const bookId = mockBookCopies.find(c => c.id === issue.bookCopyId)?.bookId;
        if (bookId) {
            acc[bookId] = (acc[bookId] || 0) + 1;
        }
        return acc;
    }, {} as Record<string, number>);

    const popularBooks = Object.entries(issueCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([bookId, issueCount]) => ({
            book: mockBooks.find(b => b.id === bookId)!,
            issueCount,
        }));
    
    const recentActivity = mockIssues.slice(-5).map(issue => {
        const copy = mockBookCopies.find(c => c.id === issue.bookCopyId);
        const book = mockBooks.find(b => b.id === copy?.bookId);
        const member = mockMembers.find(m => m.id === issue.memberId);
        let memberName = 'Unknown';
        if(member) {
            memberName = (member.user as Student)?.user?.profile?.fullName || (member.user as User)?.profile?.fullName || 'Unknown';
        }

        return {
            ...issue,
            memberName,
            bookTitle: book?.title || 'Unknown Book',
        };
    }).reverse();


    return {
        totalBooks: mockBooks.reduce((sum, book) => sum + book.totalCopies, 0),
        booksOnLoan: mockBookCopies.filter(c => c.status === BookCopyStatus.ISSUED).length,
        overdueBooks: mockIssues.filter(i => i.status === IssueStatus.OVERDUE).length,
        totalMembers: mockMembers.length,
        popularBooks,
        recentActivity,
    };
};

export const getCategories = async (): Promise<BookCategory[]> => {
    await populateInitialData();
    await delay(200);
    return [...mockCategories];
}
