"use client";

import { useEffect, useState } from "react";
import { getAllUOMS, createUOM, updateUOM, deleteUOM, getUOM, UOM } from "../actions";
import Link from "next/link";

export default function UOMPage() {
    const [uoms, setUoms] = useState<UOM[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ id: "", name: "", description: "" });
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const [searchId, setSearchId] = useState("");
    const [searchResult, setSearchResult] = useState<UOM | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchAttempted, setSearchAttempted] = useState(false);

    // Fetch all UOMs on mount
    useEffect(() => {
        loadUOMs();
    }, []);

    const loadUOMs = async () => {
        try {
            setLoading(true);
            const data = await getAllUOMS();
            setUoms(data);
        } catch (error) {
            console.error("Failed to load UOMs:", error);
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
            await createUOM(formData.name, formData.description);
            setFormData({ id: "", name: "", description: "" });
            await loadUOMs();
        } catch (error) {
            console.error("Failed to create UOM:", error);
            alert("Failed to create UOM");
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editId || !formData.name) {
            alert("Name is required");
            return;
        }
        try {
            await updateUOM(editId, formData.name, formData.description);
            setFormData({ id: "", name: "", description: "" });
            setIsEditing(false);
            setEditId(null);
            await loadUOMs();
        } catch (error) {
            console.error("Failed to update UOM:", error);
            alert("Failed to update UOM");
        }
    };

    const handleEdit = (uom: UOM) => {
        setFormData({ id: uom.id, name: uom.name, description: uom.description });
        setEditId(uom.id);
        setIsEditing(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this UOM?")) return;
        try {
            await deleteUOM(id);
            await loadUOMs();
        } catch (error) {
            console.error("Failed to delete UOM:", error);
            alert("Failed to delete UOM");
        }
    };

    const handleCancel = () => {
        setFormData({ id: "", name: "", description: "" });
        setIsEditing(false);
        setEditId(null);
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchId.trim()) {
            alert("Please enter a UOM ID to search");
            return;
        }
        try {
            setSearchLoading(true);
            setSearchAttempted(true);
            const result = await getUOM(searchId);
            setSearchResult(result);
        } catch (error) {
            console.error("Failed to search UOM:", error);
            alert("Failed to search UOM");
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
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-100" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">Units of Measurement</h1>
                            <p className="text-gray-600">Manage all measurement units in the system</p>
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
                                {isEditing ? "Edit UOM" : "Create New UOM"}
                            </h2>
                            <form onSubmit={isEditing ? handleUpdate : handleCreate} className="space-y-4">
                                {/* <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">ID</label>
                                    <input
                                        type="text"
                                        name="id"
                                        value={formData.id}
                                        onChange={handleInputChange}
                                        disabled={isEditing}
                                        placeholder="Enter ID"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
                                    />
                                </div> */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter name"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium cursor-pointer"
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
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Search UOM</h2>
                                <form onSubmit={handleSearch} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">UOM ID</label>
                                        <input
                                            type="text"
                                            value={searchId}
                                            onChange={(e) => setSearchId(e.target.value)}
                                            placeholder="Enter UOM ID to search"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                                        <p className="text-yellow-800">No UOM found with ID: <span className="font-medium">{searchId}</span></p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                            {loading ? (
                                <div className="p-8 text-center text-gray-600">Loading UOMs...</div>
                            ) : uoms.length === 0 ? (
                                <div className="p-8 text-center text-gray-600">No UOMs found. Create one to get started!</div>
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
                                            {uoms.map((uom) => (
                                                <tr key={uom.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{uom.id}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-900">{uom.name}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{uom.description}</td>
                                                    <td className="px-6 py-4 text-right text-sm space-x-2">
                                                        <button
                                                            onClick={() => handleEdit(uom)}
                                                            className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(uom.id)}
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