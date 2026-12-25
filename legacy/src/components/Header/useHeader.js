import React from 'react'


const useHeader = (window) => {

    const drawerWidth = 240;
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const container = window !== undefined ? () => window().document.body : undefined;

    const handleDrawerToggle = () => {
        setMobileOpen((prevState) => !prevState);
    };

    return {
        handleDrawerToggle,
        drawerWidth,
        mobileOpen,
        container,
    };
}

export default useHeader;
