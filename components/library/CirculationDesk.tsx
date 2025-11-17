
import React, { useState, useRef } from 'react';
import * as libraryService from '../../services/libraryService';
// FIX: Import BookCopyStatus enum to use for type safety.
import { LibraryMember, Book, BookCopy, IssueStatus, BookIssue, BookCopyStatus } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';
import { useToast } from '../common/Toast';

const CirculationDesk: React.FC = () => {
    const { showToast, ToastComponent } = useToast();

    // Issue State
    const [issueMemberCard, setIssueMemberCard] = useState('');
    const [issueBookBarcode, setIssueBookBarcode] = useState('');
    const [issueMember, setIssueMember] = useState<LibraryMember | null>(null);
    const [issueBook, setIssueBook] = useState<{ book: Book, copy: BookCopy } | null>(null);
    const [isIssuing, setIsIssuing] = useState(false);

    // Return State
    const [returnBookBarcode, setReturnBookBarcode] = useState('');
    const [returnIssue, setReturnIssue] = useState<(BookIssue & { book: Book }) | null>(null);
    const [isReturning, setIsReturning] = useState(false);
    
    const returnBarcodeRef = useRef<HTMLInputElement>(null);

    const handleFindMember = async (e: React.FormEvent) => {
        e.preventDefault();
        setIssueMember(null);
        const member = await libraryService.getMemberByCardNumber(issueMemberCard);
        if (member) {
            setIssueMember(member);
        } else {
            showToast("Member not found.", "error");
        }
    };

    const handleFindBookForIssue = async (e: React.FormEvent) => {
        e.preventDefault();
        setIssueBook(null);
        const bookData = await libraryService.getBookByBarcode(issueBookBarcode);
        if (bookData) {
            setIssueBook(bookData);
        } else {
            showToast("Book not found.", "error");
        }
    };
    
    const handleIssue = async () => {
        if (!issueMember || !issueBook) return;
        setIsIssuing(true);
        const result = await libraryService.issueBook(issueBook.copy.id, issueMember.id);
        if (result.success) {
            showToast(result.message, 'success');
            // Clear form
            setIssueMemberCard('');
            setIssueBookBarcode('');
            setIssueMember(null);
            setIssueBook(null);
        } else {
            showToast(result.message, 'error');
        }
        setIsIssuing(false);
    }
    
    const handleFindBookForReturn = async (e: React.FormEvent) => {
        e.preventDefault();
        setReturnIssue(null);
        const bookData = await libraryService.getBookByBarcode(returnBookBarcode);
        if (!bookData || bookData.copy.status !== 'issued') {
            showToast("Book is not currently issued.", "error");
            return;
        }
        
        // This is a mock; in a real app, you'd query the issue record directly
        const member = (await libraryService.getMemberByCardNumber('S0001'))!; // Dummy to get issues
        const issue = member.currentIssues.find(i => i.bookCopyId === bookData.copy.id);
        
        if (issue) {
            setReturnIssue({ ...issue, book: bookData.book });
        } else {
            showToast("Could not find the issue record for this book.", "error");
        }
    };
    
    const handleReturn = async () => {
        if (!returnIssue) return;
        setIsReturning(true);
        const result = await libraryService.returnBook(returnIssue.bookCopyId!);
        showToast(result.message, result.success ? 'success' : 'error');
        if (result.success) {
            setReturnBookBarcode('');
            setReturnIssue(null);
            returnBarcodeRef.current?.focus();
        }
        setIsReturning(false);
    }

    return (
        <div className="space-y-6">
            <ToastComponent />
            <h2 className="text-xl font-semibold">Circulation Desk</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Issue Panel */}
                <div className="bg-gray-700/50 p-4 rounded-lg space-y-4">
                    <h3 className="text-lg font-semibold text-white flex items-center"><Icon name="arrow-up-right" className="w-5 h-5 mr-2" /> Issue Book</h3>
                    <form onSubmit={handleFindMember} className="flex space-x-2">
                        <input value={issueMemberCard} onChange={e => setIssueMemberCard(e.target.value)} placeholder="Enter Member Card Number" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md" />
                        <Button type="submit" className="w-auto">Find</Button>
                    </form>
                    {issueMember && <MemberInfo member={issueMember} />}
                    <form onSubmit={handleFindBookForIssue} className="flex space-x-2">
                        <input value={issueBookBarcode} onChange={e => setIssueBookBarcode(e.target.value)} placeholder="Enter Book Barcode" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md" />
                        <Button type="submit" className="w-auto">Find</Button>
                    </form>
                    {issueBook && <BookInfo book={issueBook.book} copy={issueBook.copy} />}
                    <Button onClick={handleIssue} isLoading={isIssuing} disabled={!issueMember || !issueBook || issueBook.copy.status !== 'available'} className="w-full">
                        Confirm Issue
                    </Button>
                </div>

                {/* Return Panel */}
                <div className="bg-gray-700/50 p-4 rounded-lg space-y-4">
                     <h3 className="text-lg font-semibold text-white flex items-center"><Icon name="arrow-down-left" className="w-5 h-5 mr-2" /> Return Book</h3>
                    <form onSubmit={handleFindBookForReturn} className="flex space-x-2">
                        <input ref={returnBarcodeRef} value={returnBookBarcode} onChange={e => setReturnBookBarcode(e.target.value)} placeholder="Enter Book Barcode" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md" />
                        <Button type="submit" className="w-auto">Find</Button>
                    </form>
                    {returnIssue && <ReturnInfo issue={returnIssue} />}
                     <Button onClick={handleReturn} isLoading={isReturning} disabled={!returnIssue} className="w-full">
                        Confirm Return
                    </Button>
                </div>
            </div>
        </div>
    );
};

const MemberInfo: React.FC<{ member: LibraryMember }> = ({ member }) => {
    // FIX: Safely access profile information by checking if the member's user is a Student or a regular User.
    const profile = 'studentId' in member.user ? member.user.user.profile : member.user.profile;
    return (
        <div className="bg-gray-800 p-3 rounded-md flex items-center space-x-3">
            <img src={profile.photoUrl} alt={profile.fullName} className="w-12 h-12 rounded-full" />
            <div>
                <p className="font-semibold text-white">{profile.fullName}</p>
                <p className="text-xs text-gray-400">
                    Limit: {member.currentIssues.filter(i=>i.status!=='returned').length}/{member.maxBooksAllowed} | Status: <span className="capitalize">{member.status}</span>
                </p>
            </div>
        </div>
    );
};

const BookInfo: React.FC<{ book: Book, copy: BookCopy }> = ({ book, copy }) => (
    <div className="bg-gray-800 p-3 rounded-md flex items-center space-x-3">
        <img src={book.coverImageUrl} alt={book.title} className="w-12 h-16 object-cover rounded" />
        <div>
            <p className="font-semibold text-white">{book.title}</p>
            <p className="text-xs text-gray-400">
                Barcode: {copy.barcode} | Status: <span className="capitalize">{copy.status}</span>
            </p>
        </div>
    </div>
);

const ReturnInfo: React.FC<{ issue: BookIssue & { book: Book } }> = ({ issue }) => {
    const isOverdue = new Date() > new Date(issue.dueDate);
    return (
        <div className="bg-gray-800 p-3 rounded-md">
            {/* FIX: Use the BookCopyStatus enum for the status property to ensure type correctness. */}
            <BookInfo book={issue.book} copy={{id: '', bookId: '', barcode: '', status: BookCopyStatus.ISSUED, condition: 'good'}} />
            <div className="text-sm mt-2 space-y-1">
                <p><span className="text-gray-400">Due Date:</span> {issue.dueDate}</p>
                {isOverdue && <p className="font-bold text-red-400">This book is overdue!</p>}
            </div>
        </div>
    )
}


export default CirculationDesk;
