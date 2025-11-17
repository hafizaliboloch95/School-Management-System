
import React, { useState, useEffect, useCallback } from 'react';
import * as libraryService from '../../services/libraryService';
import { Book, BookCategory, BookListResponse } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Modal from '../common/Modal';
import BookDetailsModal from './BookDetailsModal';

const BookCatalog: React.FC = () => {
    const [data, setData] = useState<BookListResponse | null>(null);
    const [categories, setCategories] = useState<BookCategory[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    // FIX: Explicitly type the filters state to ensure `availability` has the correct union type.
    const [filters, setFilters] = useState<{
        categoryId: string;
        search: string;
        availability: 'all' | 'available';
    }>({ categoryId: '', search: '', availability: 'all' });
    const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await libraryService.getBooks(page, 12, filters);
            setData(result);
        } catch (error) {
            console.error("Failed to fetch books:", error);
        } finally {
            setIsLoading(false);
        }
    }, [page, filters]);

    useEffect(() => {
        const fetchCategories = async () => {
            const catData = await libraryService.getCategories();
            setCategories(catData);
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);
    
    // FIX: Update the filter change handler to be type-safe.
    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'availability') {
            setFilters(prev => ({ ...prev, availability: value as 'all' | 'available' }));
        } else {
            setFilters(prev => ({ ...prev, [name as 'categoryId' | 'search']: value }));
        }
    };
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        fetchData();
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Book Catalog</h2>
            {/* Filters */}
            <div className="bg-gray-700/50 p-4 rounded-lg">
                <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-1">Search by Title or Author</label>
                        <input name="search" value={filters.search} onChange={handleFilterChange} placeholder="e.g., Dune, Isaac Asimov" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                        <select name="categoryId" value={filters.categoryId} onChange={handleFilterChange} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md">
                            <option value="">All Categories</option>
                            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                        </select>
                    </div>
                    <div>
                         <Button type="submit" className="w-full"><Icon name="search" className="w-5 h-5 mr-2"/> Search</Button>
                    </div>
                </form>
            </div>
            
            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {isLoading && Array.from({length: 12}).map((_, i) => (
                    <div key={i} className="bg-gray-700/50 rounded-lg animate-pulse aspect-[2/3]"></div>
                ))}
                {!isLoading && data?.books.map(book => (
                    <div key={book.id} className="relative group cursor-pointer" onClick={() => setSelectedBookId(book.id)}>
                        <img src={book.coverImageUrl} alt={book.title} className="w-full h-auto object-cover rounded-lg aspect-[2/3] transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex flex-col justify-end p-2 text-white">
                            <h3 className="font-bold text-sm">{book.title}</h3>
                            <p className="text-xs text-gray-300">{book.authors[0]}</p>
                        </div>
                         <span className={`absolute top-2 right-2 px-2 py-1 text-xs font-medium rounded-full ${
                             book.availableCopies > 0 ? 'bg-green-500/80 text-white' : 'bg-red-500/80 text-white'
                         }`}>
                             {book.availableCopies > 0 ? 'Available' : 'Issued'}
                         </span>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center text-sm text-gray-400">
                <span>Showing {data ? ((page-1)*12)+1 : 0}-{Math.min(page*12, data?.total || 0)} of {data?.total}</span>
                <div className="flex items-center space-x-2">
                    <Button size="sm" variant="secondary" onClick={() => setPage(p => p-1)} disabled={page === 1} className="w-auto">Previous</Button>
                    <span>Page {page} of {data?.totalPages}</span>
                    <Button size="sm" variant="secondary" onClick={() => setPage(p => p+1)} disabled={page === data?.totalPages} className="w-auto">Next</Button>
                </div>
            </div>

            <Modal isOpen={!!selectedBookId} onClose={() => setSelectedBookId(null)} title="Book Details" size="xl">
                {selectedBookId && <BookDetailsModal bookId={selectedBookId} />}
            </Modal>
        </div>
    );
};

export default BookCatalog;
