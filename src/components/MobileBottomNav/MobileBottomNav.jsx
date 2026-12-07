import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetCartQuery } from "../../store/api/authApi";
import "./MobileBottomNav.css";

const icons = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    category: <><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" /></>,
    cart: <><path d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
    account: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function MobileBottomNav({ isMobileMenuOpen, onCategoryClick }) {
    const location = useLocation();
    const { isAuthenticated } = useSelector((state) => state.auth);
    const localCart = useSelector((state) => state.cart);
    const { data: cartData } = useGetCartQuery(undefined, { skip: !isAuthenticated });
    const cart = cartData?.data?.cart ?? cartData?.data ?? cartData;
    const cartCount = Number(cartData?.meta?.count ?? cart?.meta?.count ?? cart?.count
        ?? localCart.reduce((count, item) => count + Number(item.quantity || 0), 0));
    const items = [
        { label: "Home", to: "/", icon: "home", active: location.pathname === "/" },
        { label: "Category", icon: "category", active: isMobileMenuOpen, onClick: onCategoryClick },
        { label: "Cart", to: "/cart", icon: "cart", active: location.pathname === "/cart" },
        { label: "Account", to: "/account", icon: "account", active: location.pathname === "/account" },
    ];

    return (
        <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
            {items.map((item) => (
                item.to ? (
                    <Link
                        key={item.label}
                        to={item.to}
                        className={`mobile-bottom-nav__item${item.active ? " is-active" : ""}`}
                        aria-current={item.active ? "page" : undefined}
                    >
                        <BottomNavItemContent item={item} cartCount={cartCount} />
                    </Link>
                ) : (
                    <button
                        key={item.label}
                        type="button"
                        className={`mobile-bottom-nav__item${item.active ? " is-active" : ""}`}
                        onClick={item.onClick}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <BottomNavItemContent item={item} cartCount={cartCount} />
                    </button>
                )
            ))}
        </nav>
    );
}

function BottomNavItemContent({ item, cartCount }) {
    return (
        <>
            <span className="mobile-bottom-nav__icon-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">{icons[item.icon]}</svg>
                {item.icon === "cart" && cartCount > 0 && (
                    <span className="mobile-bottom-nav__count" aria-label={`${cartCount} items in cart`}>
                        {cartCount > 99 ? "99+" : cartCount}
                    </span>
                )}
            </span>
            <span>{item.label}</span>
        </>
    );
}

export default MobileBottomNav;
