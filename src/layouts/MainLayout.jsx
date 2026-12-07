import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import MobileBottomNav from "../components/MobileBottomNav/MobileBottomNav";
import { useState } from "react";

function MainLayout() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <Header
                isMobileMenuOpen={isMobileMenuOpen}
                onMobileMenuOpenChange={setIsMobileMenuOpen}
            />
            <main>
                <Outlet />
            </main>
            <Footer />
            <MobileBottomNav
                isMobileMenuOpen={isMobileMenuOpen}
                onCategoryClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            />
        </>
    );
}

export default MainLayout;
