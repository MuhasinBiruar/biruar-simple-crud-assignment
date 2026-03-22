"use client";

import { useEffect, useState } from "react";
import { getAllMedicalTests, createMedicalTest, updateMedicalTest, deleteMedicalTest, getMedicalTest, getMedicalTestForEdit, medicalTest, medicalTestFormData, getAllUOMS, getAllTestCategories, UOM, testCategory } from "../actions";
import Link from "next/link";

export default function MedicalTestsPage() {
    const [tests, setTests] = useState<medicalTest[]>([]);
    const [uoms, setUoms] = useState<UOM[]>([]);
    const [categories, setCategories] = useState<testCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ name: "", description: "", uom_id: "", test_category_id: "", normalmin: "", normalmax: "" });
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const [searchId, setSearchId] = useState("");
    const [searchResult, setSearchResult] = useState<medicalTest | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchAttempted, setSearchAttempted] = useState(false);

    // Fetch all data on mount
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [testsData, uomsData, categoriesData] = await Promise.all([
                getAllMedicalTests(),
                getAllUOMS(),
                getAllTestCategories()
            ]);
            setTests(testsData);
            setUoms(uomsData);
            setCategories(categoriesData);
        } catch (error) {
            console.error("Failed to load data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.uom_id || !formData.test_category_id) {
            alert("Name, UOM, and Test Category are required");
            return;
        }
        try {
            await createMedicalTest(formData.name, formData.description, formData.uom_id, formData.test_category_id, formData.normalmin, formData.normalmax);
            setFormData({ name: "", description: "", uom_id: "", test_category_id: "", normalmin: "", normalmax: "" });
            await loadData();
        } catch (error) {
            console.error("Failed to create medical test:", error);
            alert("Failed to create medical test");
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editId || !formData.name || !formData.uom_id || !formData.test_category_id) {
            alert("Name, UOM, and Test Category are required");
            return;
        }
        try {
            await updateMedicalTest(editId, formData.name, formData.description, formData.uom_id, formData.test_category_id, formData.normalmin, formData.normalmax);
            setFormData({ name: "", description: "", uom_id: "", test_category_id: "", normalmin: "", normalmax: "" });
            setIsEditing(false);
            setEditId(null);
            await loadData();
        } catch (error) {
            console.error("Failed to update medical test:", error);
            alert("Failed to update medical test");
        }
    };

    const handleEdit = async (test: medicalTest) => {
        try {
            const editData = await getMedicalTestForEdit(test.id);
            if (editData) {
                setFormData({
                    name: editData.name,
                    description: editData.description,
                    uom_id: editData.iduom,
                    test_category_id: editData.idcategory,
                    normalmin: editData.normalmin,
                    normalmax: editData.normalmax
                });
                setEditId(test.id);
                setIsEditing(true);
            }
        } catch (error) {
            console.error("Failed to load test for editing:", error);
            alert("Failed to load test data for editing");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this medical test?")) return;
        try {
            await deleteMedicalTest(id);
            await loadData();
        } catch (error) {
            console.error("Failed to delete medical test:", error);
            alert("Failed to delete medical test");
        }
    };

    const handleCancel = () => {
        setFormData({ name: "", description: "", uom_id: "", test_category_id: "", normalmin: "", normalmax: "" });
        setIsEditing(false);
        setEditId(null);
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchId.trim()) {
            alert("Please enter a medical test ID to search");
            return;
        }
        try {
            setSearchLoading(true);
            setSearchAttempted(true);
            const result = await getMedicalTest(searchId);
            setSearchResult(result);
        } catch (error) {
            console.error("Failed to search medical test:", error);
            alert("Failed to search medical test");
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
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-100" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">Medical Tests</h1>
                            <p className="text-gray-600">Manage all medical tests in the system</p>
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
                                {isEditing ? "Edit Medical Test" : "Create New Medical Test"}
                            </h2>
                            <form onSubmit={isEditing ? handleUpdate : handleCreate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter test name"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        placeholder="Enter description"
                                        rows={2}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">UOM</label>
                                    <select
                                        name="uom_id"
                                        value={formData.uom_id}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select a UOM</option>
                                        {uoms.map(uom => (
                                            <option key={uom.id} value={uom.id}>{uom.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Test Category</label>
                                    <select
                                        name="test_category_id"
                                        value={formData.test_category_id}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Normal Min</label>
                                    <input
                                        type="number"
                                        name="normalmin"
                                        value={formData.normalmin}
                                        onChange={handleInputChange}
                                        placeholder="Enter normal min value"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Normal Max</label>
                                    <input
                                        type="number"
                                        name="normalmax"
                                        value={formData.normalmax}
                                        onChange={handleInputChange}
                                        placeholder="Enter normal max value"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium cursor-pointer"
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
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Test</h2>
                                <form onSubmit={handleSearch} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Test ID</label>
                                        <input
                                            type="text"
                                            value={searchId}
                                            onChange={(e) => setSearchId(e.target.value)}
                                            placeholder="Enter test ID to search"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            type="submit"
                                            disabled={searchLoading}
                                            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium cursor-pointer disabled:bg-green-400"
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
                                        <div className="space-y-2 text-sm">
                                            {[
                                                { key: "id", label: "ID", value: searchResult.id },
                                                { key: "name", label: "Name", value: searchResult.name },
                                                { key: "category", label: "Category", value: searchResult.category },
                                                { key: "unit", label: "Unit", value: searchResult.unit },
                                                { key: "normalmin", label: "Normal Min", value: searchResult.normalmin },
                                                { key: "normalmax", label: "Normal Max", value: searchResult.normalmax }
                                            ].map(item => (
                                                <p key={item.key}><span className="font-medium text-gray-700">{item.label}:</span> {item.value}</p>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {searchAttempted && !searchResult && !searchLoading && (
                                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                        <p className="text-yellow-800">No medical test found with ID: <span className="font-medium">{searchId}</span></p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                            {loading ? (
                                <div className="p-8 text-center text-gray-600">Loading medical tests...</div>
                            ) : tests.length === 0 ? (
                                <div className="p-8 text-center text-gray-600">No medical tests found. Create one to get started!</div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Unit</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Normal Min</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Normal Max</th>
                                                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {tests.map((test) => (
                                                <tr key={test.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{test.name}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{test.category}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{test.unit}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{test.normalmin}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{test.normalmax}</td>
                                                    <td className="px-6 py-4 text-right text-sm space-x-2">
                                                        <button
                                                            onClick={() => handleEdit(test)}
                                                            className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(test.id)}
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