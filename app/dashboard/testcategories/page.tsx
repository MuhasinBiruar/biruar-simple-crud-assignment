"use client";

import { useEffect, useState } from "react";
import { getAllTestCategories, createTestCategory, updateTestCategory, deleteTestCategory, getTestCategory, testCategory } from "../actions";
import Link from "next/link";

export default function TestCategoriesPage() {
    const [categories, setCategories] = useState<testCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ name: "", description: "" });
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const [searchId, setSearchId] = useState("");
    const [searchResult, setSearchResult] = useState<testCategory | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchAttempted, setSearchAttempted] = useState(false);

    // Fetch all test categories on mount
    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            setLoading(true);
            const data = await getAllTestCategories();
            setCategories(data);
        } catch (error) {
            console.error("Failed to load test categories:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) {
            alert("Name is required");
            return;
        }
        try {
            await createTestCategory(formData.name, formData.description);
            setFormData({name: "", description: "" });
            await loadCategories();
        } catch (error) {
            console.error("Failed to create test category:", error);
            alert("Failed to create test category");
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editId || !formData.name) {
            alert("Name is required");
            return;
        }
        try {
            await updateTestCategory(editId, formData.name, formData.description);
            setFormData({ name: "", description: "" });
            setIsEditing(false);
            setEditId(null);
            await loadCategories();
        } catch (error) {
            console.error("Failed to update test category:", error);
            alert("Failed to update test category");
        }
    };

    const handleEdit = (category: testCategory) => {
        setFormData({ name: category.name, description: category.description });
        setEditId(category.id);
        setIsEditing(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this test category?")) return;
        try {
            await deleteTestCategory(id);
            await loadCategories();
        } catch (error) {
            console.error("Failed to delete test category:", error);
            alert("Failed to delete test category");
        }
    };

    const handleCancel = () => {
        setFormData({ name: "", description: "" });
        setIsEditing(false);
        setEditId(null);
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchId.trim()) {
            alert("Please enter a test category ID to search");
            return;
        }
        try {
            setSearchLoading(true);
            setSearchAttempted(true);
            const result = await getTestCategory(searchId);
            setSearchResult(result);
        } catch (error) {
            console.error("Failed to search test category:", error);
            alert("Failed to search test category");
            setSearchResult(null);
        } finally {
            setSearchLoading(false);
        }
    };

    const handleClearSearch = () => {
        setSearchId("");
        setSearchResult(null);
        setSearchAttempted(false);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="relative overflow-hidden border-b border-gray-200">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-blue-100" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">Test Categories</h1>
                            <p className="text-gray-600">Manage all test categories in the system</p>
                        </div>
                        <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                            ← Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow border border-gray-200 p-6 sticky top-4">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                {isEditing ? "Edit Test Category" : "Create New Test Category"}
                            </h2>
                            <form onSubmit={isEditing ? handleUpdate : handleCreate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter name"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        placeholder="Enter description"
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium cursor-pointer"
                                    >
                                        {isEditing ? "Update" : "Create"}
                                    </button>
                                    {isEditing && (
                                        <button
                                            type="button"
                                            onClick={handleCancel}
                                            className="flex-1 bg-gray-300 text-gray-900 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium cursor-pointer"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>

                            {/* Search Section */}
                            <div className="mt-8 pt-8 border-t border-gray-200">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Category</h2>
                                <form onSubmit={handleSearch} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Category ID</label>
                                        <input
                                            type="text"
                                            value={searchId}
                                            onChange={(e) => setSearchId(e.target.value)}
                                            placeholder="Enter category ID to search"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            type="submit"
                                            disabled={searchLoading}
                                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium cursor-pointer disabled:bg-blue-400"
                                        >
                                            {searchLoading ? "Searching..." : "Search"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleClearSearch}
                                            className="flex-1 bg-gray-300 text-gray-900 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium cursor-pointer"
                                        >
                                            Clear
                                        </button>
                                    </div>
                                </form>

                                {/* Search Result */}
                                {searchResult && (
                                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <h3 className="font-semibold text-blue-900 mb-2">Search Result</h3>
                                        <div className="space-y-2">
                                            <p><span className="font-medium text-gray-700">ID:</span> {searchResult.id}</p>
                                            <p><span className="font-medium text-gray-700">Name:</span> {searchResult.name}</p>
                                            <p><span className="font-medium text-gray-700">Description:</span> {searchResult.description}</p>
                                        </div>
                                    </div>
                                )}
                                {searchAttempted && !searchResult && !searchLoading && (
                                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                        <p className="text-yellow-800">No test category found with ID: <span className="font-medium">{searchId}</span></p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                            {loading ? (
                                <div className="p-8 text-center text-gray-600">Loading test categories...</div>
                            ) : categories.length === 0 ? (
                                <div className="p-8 text-center text-gray-600">No test categories found. Create one to get started!</div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">ID</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                                                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {categories.map((category) => (
                                                <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{category.id}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-900">{category.name}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{category.description}</td>
                                                    <td className="px-6 py-4 text-right text-sm space-x-2">
                                                        <button
                                                            onClick={() => handleEdit(category)}
                                                            className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(category.id)}
                                                            className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}