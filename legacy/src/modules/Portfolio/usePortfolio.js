import { useState } from "react";

const usePortfolio = () => {
    const [open, setOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(null);

    const handleClickOpen = (index) => {
        setCurrentIndex(index);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentIndex(null);
    };
   
    return {
        open,
        handleClose,
        currentIndex,
        handleClickOpen,
    };
}

export default usePortfolio;
