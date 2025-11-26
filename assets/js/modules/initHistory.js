export default function initHistory() {

    const openCloseHistoryModal = () => {

        const historyModalBox = document.querySelector(".historyWrapper");
        const darkFocus = document.querySelector(".darkFocus");
        const closeBtn = document.querySelector(".closeHistory");
        
        const closeModal = () => {

            darkFocus.classList.remove("active");
            historyModalBox.classList.remove("active");
            window.removeEventListener("keyup", closeModal);
        }
    
        // Close history modal
        closeBtn.addEventListener("click", closeModal);
        window.addEventListener("keyup", (e) => {
    
            if (e.key === "Escape") {
                closeModal();
            }
        });
    
        // Opens the History modal
        document.querySelector(".openHistoryBtn").addEventListener("click", () => {
            darkFocus.classList.add("active");
            historyModalBox.classList.add("active");
        });
    }
    openCloseHistoryModal();

    const registers = document.querySelectorAll(".register");

    // Open/Close month registers
    document.querySelectorAll(".monthHistoryTitle").forEach((month) => {

        let id = month.getAttribute("data-id");

        month.addEventListener("click", () => {  

            month.querySelector(".arrow").classList.toggle("active");

            registers.forEach((register) => {
                
                if (id === register.getAttribute("data-id"))
                    register.classList.toggle("active");
            });
        });
    });
}


// TODO: 
// - construir registers;
// - calcular tempo de pausa;
