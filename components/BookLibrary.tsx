'use client';

import { useState } from 'react';
import { Search, Plus, X, Tag, BookOpen, Edit, Trash2 } from 'lucide-react';

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  tags: string[];
  notes: string;
}

export default function BookLibrary() {
  const [books, setBooks] = useState<Book[]>([
    {
      id: '1',
      title: 'Algebra Fundamentals',
      author: 'John Smith',
      isbn: '978-0-123456-78-9',
      category: 'Algebra',
      tags: ['beginner', 'fundamentals'],
      notes: 'Great for introducing basic concepts',
    },
    {
      id: '2',
      title: 'Geometry Essentials',
      author: 'Jane Doe',
      isbn: '978-0-987654-32-1',
      category: 'Geometry',
      tags: ['shapes', 'proofs'],
      notes: 'Excellent visual examples',
    },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const categories = ['all', 'Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry'];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addBook = (book: Omit<Book, 'id'>) => {
    setBooks([...books, { ...book, id: Date.now().toString() }]);
    setShowAddModal(false);
  };

  const deleteBook = (id: string) => {
    setBooks(books.filter(b => b.id !== id));
    setSelectedBook(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Book Library</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={20} />
          Add Book
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search books, authors, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBooks.map(book => (
          <div
            key={book.id}
            onClick={() => setSelectedBook(book)}
            className="border rounded-lg p-4 hover:shadow-md cursor-pointer transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <BookOpen className="text-indigo-600" size={24} />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteBook(book.id);
                }}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <h3 className="font-bold text-lg mb-1">{book.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{book.author}</p>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                {book.category}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {book.tags.map((tag, idx) => (
                <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded flex items-center gap-1">
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold">{selectedBook.title}</h3>
              <button onClick={() => setSelectedBook(null)}>
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="font-semibold text-gray-700">Author:</label>
                <p>{selectedBook.author}</p>
              </div>
              <div>
                <label className="font-semibold text-gray-700">ISBN:</label>
                <p>{selectedBook.isbn}</p>
              </div>
              <div>
                <label className="font-semibold text-gray-700">Category:</label>
                <p>{selectedBook.category}</p>
              </div>
              <div>
                <label className="font-semibold text-gray-700">Tags:</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedBook.tags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="font-semibold text-gray-700">Notes & Annotations:</label>
                <textarea
                  value={selectedBook.notes}
                  onChange={(e) => {
                    const updatedBooks = books.map(b =>
                      b.id === selectedBook.id ? { ...b, notes: e.target.value } : b
                    );
                    setBooks(updatedBooks);
                    setSelectedBook({ ...selectedBook, notes: e.target.value });
                  }}
                  className="w-full mt-2 p-3 border rounded-lg min-h-32"
                  placeholder="Add your notes, highlights, and reflections here..."
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add Book</h3>
              <button onClick={() => setShowAddModal(false)}>
                <X size={24} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const tags = (formData.get('tags') as string).split(',').map(t => t.trim());
                addBook({
                  title: formData.get('title') as string,
                  author: formData.get('author') as string,
                  isbn: formData.get('isbn') as string,
                  category: formData.get('category') as string,
                  tags,
                  notes: formData.get('notes') as string,
                });
              }}
            >
              <div className="space-y-4">
                <input
                  name="title"
                  type="text"
                  placeholder="Book Title"
                  required
                  className="w-full px-3 py-2 border rounded"
                />
                <input
                  name="author"
                  type="text"
                  placeholder="Author"
                  required
                  className="w-full px-3 py-2 border rounded"
                />
                <input
                  name="isbn"
                  type="text"
                  placeholder="ISBN"
                  className="w-full px-3 py-2 border rounded"
                />
                <select name="category" className="w-full px-3 py-2 border rounded">
                  <option value="Algebra">Algebra</option>
                  <option value="Geometry">Geometry</option>
                  <option value="Calculus">Calculus</option>
                  <option value="Statistics">Statistics</option>
                  <option value="Trigonometry">Trigonometry</option>
                </select>
                <input
                  name="tags"
                  type="text"
                  placeholder="Tags (comma-separated)"
                  className="w-full px-3 py-2 border rounded"
                />
                <textarea
                  name="notes"
                  placeholder="Notes"
                  className="w-full px-3 py-2 border rounded min-h-24"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
                >
                  Add Book
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
