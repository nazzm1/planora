document.addEventListener("DOMContentLoaded", function () {

    let usernameInput = document.getElementById("username");

    if (usernameInput === null) {
        return;
    }

    let form = usernameInput.closest("form");

    // Убираем цифры
    usernameInput.addEventListener("input", function () {
        this.value = this.value.replace(/[0-9]/g, "");
    });

    
// Проверка количества гостей
    let guestsInput = document.getElementById("guests");

    if (guestsInput !== null) {

        guestsInput.addEventListener("input", function () {

            // Оставляем только цифры
            this.value = this.value.replace(/[^0-9]/g, "");

        });

        guestsInput.addEventListener("change", function () {

            let guests = Number(this.value);

            if (this.value !== "" && guests < 1) {
                alert("Количество гостей должно быть больше нуля!");
                this.value = "";
            }

        });
    }
    // Проверка бюджета
    let budgetInput = document.getElementById("budget");

    if (budgetInput !== null) {

        budgetInput.addEventListener("input", function () {

            // Оставляем только цифры
            this.value = this.value.replace(/[^0-9]/g, "");

        });

        budgetInput.addEventListener("change", function () {

            let budget = Number(this.value);

            if (this.value !== "" && budget < 5000) {
                alert("Минимальный бюджет мероприятия — 5000 ₸!");
                this.value = "";
            }

        });
    }
});