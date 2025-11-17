
import React, { useState, useEffect } from 'react';
import { Book, BookCopy, BookIssue, BookCopyStatus } from '../../types';
import * as libraryService from '../../services/libraryService';
import Icon from '../common/Icon';

interface BookDetailsModalProps {
  bookId: string;
}

type EnrichedBook = Book & { copies: BookCopy[], issues: BookIssue[] };

const BookDetailsModal: React.FC<BookDetailsModalProps> = ({ bookId }) => {
    const [book, setBook] = useState<EnrichedBook | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchBook = async () => {
            setIsLoading(true);
            const data = await libraryService.getBookById(bookId);
            setBook(data);
            setIsLoading(false);
        };
        fetchBook();
    }, [bookId]);

    const getStatusChip = (status: BookCopyStatus) => {
        const styles = {
            [BookCopyStatus.AVAILABLE]: 'bg-green-500/20 text-green-300',
            [BookCopyStatus.ISSUED]: 'bg-blue-500/20 text-blue-300',
            [BookCopyStatus.RESERVED]: 'bg-yellow-500/20 text-yellow-300',
            [BookCopyStatus.LOST]: 'bg-red-500/20 text-red-300',
            [BookCopyStatus.DAMAGED]: 'bg-orange-500/20 text-orange-300',
            [BookCopyStatus.MAINTENANCE]: 'bg-gray-500/20 text-gray-300',
        };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${styles[status]}`}>{status}</span>;
    };

    if (isLoading || !book) {
        return <div className="text-center p-10">Loading book details...</div>;
    }

    return (
        <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
                <img src={book.coverImageUrl} alt={book.title} className="w-full h-auto object-cover rounded-lg shadow-lg" />
            </div>
            <div className="md:w-2/3 space-y-4">
                <h2 className="text-2xl font-bold text-white">{book.title}</h2>
                <p className="text-md text-gray-400">by {book.authors.join(', ')}</p>
                <div className="flex items-center space-x-4 text-sm">
                    <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">{book.categoryName}</span>
                    <span>{book.publisher}, {book.publicationYear}</span>
                </div>
                <p className="text-sm text-gray-300 max-h-24 overflow-y-auto">{book.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <InfoItem icon="barcode" label="ISBN" value={book.isbn} />
                    <InfoItem icon="check-circle" label="Available" value={`${book.availableCopies} / ${book.totalCopies}`} />
                </div>
                
                <div className="space-y-2">
                    <h3 className="font-semibold text-lg border-b border-gray-700 pb-1">Copies</h3>
                    <div className="max-h-32 overflow-y-auto">
                        <table className="w-full text-sm text-left">
                            <tbody className="text-gray-300">
                                {book.copies.map(copy => (
                                    <tr key={copy.id}>
                                        <td className="p-1">Barcode: <span className="font-mono text-purple-300">{copy.barcode}</span></td>
                                        <td className="p-1 text-right">{getStatusChip(copy.status)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                 <div className="space-y-2">
                    <h3 className="font-semibold text-lg border-b border-gray-700 pb-1">Issue History</h3>
                    <div className="max-h-32 overflow-y-auto">
                         <table className="w-full text-sm text-left">
                            <tbody className="text-gray-300">
                                {book.issues.map(issue => (
                                    <tr key={issue.id}>
                                        <td className="p-1">Issued to {issue.memberId} on {issue.issueDate}</td>
                                        <td className="p-1 text-right capitalize">{issue.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};

const InfoItem: React.FC<{ icon: 'barcode' | 'check-circle', label: string, value: string }> = ({ icon, label, value }) => (
    <div className="flex items-center space-x-2">
        <Icon name={icon} className="w-5 h-5 text-gray-400" />
        <div>
            <p className="text-xs text-gray-400">{label}</p>
            <p className="font-semibold text-white">{value}</p>
        </div>
    </div>
);

export default BookDetailsModal;
