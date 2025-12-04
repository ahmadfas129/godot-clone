import Header from '@/components/Header';
import AuthForm from '@/components/AuthForm';
import Footer from '@/components/Footer';

export default function SignupPage() {
    return (
        <>
            <Header />
            <AuthForm mode="signup" />
            <Footer />
        </>
    );
}
