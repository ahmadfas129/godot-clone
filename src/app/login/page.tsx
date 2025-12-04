import Header from '@/components/Header';
import AuthForm from '@/components/AuthForm';
import Footer from '@/components/Footer';

export default function LoginPage() {
    return (
        <>
            <Header />
            <AuthForm mode="login" />
            <Footer />
        </>
    );
}
