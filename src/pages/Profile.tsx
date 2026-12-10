import AccountForm from "../components/profile/AccountForm";
import InstructorProfileForm from "../components/profile/InstructorProfileForm";
import { useAuthStore } from "../stores/useAuthStore";

const Profile = () => {
    const user = useAuthStore((s) => s.user);

    if (!user) return null;

    return (
        <div className="min-h-screen bg-white mb-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
                <div>
                    <h1 className="text-2xl font-medium tracking-tight text-secondary">Profile</h1>
                    <p className="mt-1.5 text-sm text-secondary/65">Manage your account information.</p>
                </div>

                <section className="rounded-xl border border-zinc-200 p-5">
                    <h2 className="font-medium mb-4">Account</h2>
                    <AccountForm key={user.id} user={user} />
                </section>

                {user.role === "INSTRUCTOR" && (
                    <section className="rounded-xl border border-zinc-200 p-5">
                        <h2 className="font-medium mb-1">Instructor profile</h2>
                        <p className="text-xs text-secondary/65 mb-4">This information is shown to your students.</p>
                        <InstructorProfileForm />
                    </section>
                )}
            </div>
        </div>
    );
};

export default Profile;