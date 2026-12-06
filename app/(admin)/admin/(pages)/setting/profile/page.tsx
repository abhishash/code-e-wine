
"use client";

import { useState } from "react";
import {
    Camera,
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Lock,
    Save,
    Eye,
    EyeOff,
} from "lucide-react";

interface ProfileType {
    fullName: string;
    username: string;
    email: string;
    phone: string;
    role: string;
    location: string;
    bio: string;
    avatar: string;
}

export default function ProfileSettings() {
    const [profile, setProfile] = useState<ProfileType>({
        fullName: "John Doe",
        username: "johndoe",
        email: "john@example.com",
        phone: "+91 9876543210",
        role: "Administrator",
        location: "New Delhi, India",
        bio: "Full Stack Developer with experience in building modern web applications.",
        avatar: "",
    });

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (
        field: keyof ProfileType,
        value: string
    ) => {
        setProfile((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleAvatarChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (file) {
            setProfile((prev) => ({
                ...prev,
                avatar: URL.createObjectURL(file),
            }));
        }
    };

    const handleSave = async () => {
        try {
            const response = await fetch("/api/settings/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(profile),
            });

            if (!response.ok) {
                throw new Error("Profile update failed");
            }

            alert("Profile updated successfully!");
        } catch (error) {
            console.error(error);
            alert("Unable to update profile");
        }
    };

    const handlePasswordUpdate = async () => {
        if (password.newPassword !== password.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        if (!password.currentPassword || !password.newPassword) {
            alert("Please fill all password fields");
            return;
        }

        // Connect this to your authenticated password update API.
        console.log("Password update requested");
    };

    return (
        <div className="space-y-6">

            {/* Profile Header */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    My Profile
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your personal information and account settings.
                </p>
            </div>

            {/* Profile Information */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">

                <div className="mb-6 flex items-center gap-5">
                    <div className="relative">
                        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                            {profile.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User size={38} className="text-gray-400" />
                            )}
                        </div>

                        <label className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-blue-600 p-2 text-white shadow">
                            <Camera size={15} />
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarChange}
                                className="hidden"
                            />
                        </label>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-900">
                            {profile.fullName}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {profile.role}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                            JPG, PNG or WEBP. Maximum 2MB.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                    {/* Full Name */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Full Name
                        </label>
                        <input
                            value={profile.fullName}
                            onChange={(e) => handleChange("fullName", e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Username */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Username
                        </label>
                        <input
                            value={profile.username}
                            onChange={(e) => handleChange("username", e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={profile.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Phone Number
                        </label>
                        <input
                            value={profile.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Role
                        </label>
                        <input
                            value={profile.role}
                            disabled
                            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500"
                        />
                    </div>

                    {/* Location */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Location
                        </label>
                        <input
                            value={profile.location}
                            onChange={(e) => handleChange("location", e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                </div>

                {/* Bio */}
                <div className="mt-5">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Bio
                    </label>
                    <textarea
                        rows={4}
                        value={profile.bio}
                        onChange={(e) => handleChange("bio", e.target.value)}
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                </div>

                <div className="mt-6 flex justify-end border-t pt-5">
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        <Save size={17} />
                        Save Profile
                    </button>
                </div>
            </div>
        </div>
    );
}
