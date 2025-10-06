import React, { useState } from 'react';
import { ProfileIcons } from '../constants';
import type { DoctorProfile, DoctorPost, Follower } from '../types';

interface DoctorProfilePageProps {
    profile: DoctorProfile;
    posts: DoctorPost[];
    followers: Follower[];
    following: Follower[];
}

type Tab = 'posts' | 'followers' | 'following';

const DoctorProfilePage: React.FC<DoctorProfilePageProps> = ({ profile, posts, followers, following }) => {
    const [activeTab, setActiveTab] = useState<Tab>('posts');

    const StatItem: React.FC<{ value: number; label: string }> = ({ value, label }) => (
        <div className="text-center">
            <p className="font-bold text-2xl text-text-primary">{value.toLocaleString()}</p>
            <p className="text-sm text-text-secondary">{label}</p>
        </div>
    );

    const TabButton: React.FC<{ tabId: Tab, label: string, icon: React.ReactNode }> = ({ tabId, label, icon }) => (
        <button
            onClick={() => setActiveTab(tabId)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-all duration-300 border-b-2 ${
                activeTab === tabId
                    ? 'border-highlight text-highlight'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-slate-300'
            }`}
        >
            {icon}
            {label}
        </button>
    );
    
    const UserList: React.FC<{ users: Follower[], emptyMessage: string, actionText: string }> = ({ users, emptyMessage, actionText }) => (
        <div className="space-y-3">
            {users.length > 0 ? users.map(user => (
                 <div key={user.id} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                        <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full"/>
                        <div>
                            <p className="font-semibold text-text-primary">{user.name}</p>
                            <p className="text-sm text-text-secondary">{user.specialty}</p>
                        </div>
                    </div>
                    <button className="px-4 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-full hover:bg-slate-100 text-text-primary">
                        {actionText}
                    </button>
                </div>
            )) : <p className="text-center text-text-secondary py-12">{emptyMessage}</p>}
        </div>
    );

    const AboutItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
        <div className="flex items-start gap-3">
            <div className="flex-shrink-0 text-highlight mt-1">{icon}</div>
            <div>
                <h4 className="font-semibold text-text-primary">{title}</h4>
                <div className="text-sm text-text-secondary">{children}</div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch(activeTab) {
            case 'posts':
                return (
                    <div className="space-y-6">
                        {posts.map(post => (
                            <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3 mb-4">
                                    <img src={profile.avatar} alt={profile.name} className="w-12 h-12 rounded-full"/>
                                    <div>
                                        <p className="font-bold text-text-primary">{profile.name}</p>
                                        <p className="text-xs text-text-secondary">{post.date}</p>
                                    </div>
                                </div>
                                <p className="text-text-primary">{post.content}</p>
                                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-200/80 text-sm text-text-secondary font-medium">
                                    <span>{post.likes.toLocaleString()} Likes</span>
                                    <span>{post.comments.toLocaleString()} Comments</span>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            case 'followers':
                return <UserList users={followers} emptyMessage="Dr. El-Masry has no followers yet." actionText="Follow Back"/>;
            case 'following':
                return <UserList users={following} emptyMessage="Dr. El-Masry is not following anyone yet." actionText="Unfollow"/>;
            default:
                return null;
        }
    }

    return (
        <div className="w-full animate-fadeIn max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header Section */}
                <div className="h-48 bg-gradient-to-br from-highlight/20 via-blue-50 to-purple-50"></div>
                
                <div className="p-6">
                    {/* Avatar, Name, and Actions */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-24 sm:-mt-20 relative">
                        <img src={profile.avatar} alt={profile.name} className="w-32 h-32 rounded-full border-4 border-white shadow-lg flex-shrink-0"/>
                        <div className="sm:ml-6 mt-4 sm:mt-0 text-center sm:text-left">
                            <h1 className="text-3xl font-bold text-text-primary">{profile.name}</h1>
                            <p className="text-text-secondary">{profile.specialty}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-4 sm:mt-0 sm:ml-auto">
                             <button className="px-5 py-2 text-sm font-semibold bg-highlight text-white rounded-full shadow-md hover:brightness-110 transition-all">Follow</button>
                             <button className="px-5 py-2 text-sm font-semibold bg-slate-200 text-text-primary rounded-full hover:bg-slate-300 transition-all">Message</button>
                        </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex justify-around items-center my-6 py-4 border-y border-slate-200">
                        <StatItem value={profile.stats.posts} label="Posts"/>
                        <StatItem value={profile.stats.followers} label="Followers"/>
                        <StatItem value={profile.stats.following} label="Following"/>
                    </div>
                    
                    {/* About Section */}
                    <div className="mb-6 p-4 bg-slate-50/70 rounded-lg">
                        <h3 className="text-lg font-bold text-text-primary mb-3">About Dr. El-Masry</h3>
                        <p className="text-sm text-text-secondary mb-4">{profile.bio}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <AboutItem icon={<ProfileIcons.Clinic className="w-5 h-5"/>} title="Experience">
                                {profile.about.experience}
                            </AboutItem>
                            <AboutItem icon={<ProfileIcons.License className="w-5 h-5"/>} title="Certifications">
                                <ul className="list-disc list-inside">
                                    {profile.about.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
                                </ul>
                            </AboutItem>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <nav className="flex justify-center items-center gap-4 border-t border-slate-200">
                    <TabButton tabId="posts" label="Posts" icon={<ProfileIcons.Posts className="w-5 h-5"/>}/>
                    <TabButton tabId="followers" label="Followers" icon={<ProfileIcons.User className="w-5 h-5"/>}/>
                    <TabButton tabId="following" label="Following" icon={<ProfileIcons.UserPlus className="w-5 h-5"/>}/>
                </nav>

                {/* Content Area */}
                <main className="bg-slate-100/70 p-6">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default DoctorProfilePage;