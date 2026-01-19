const base_url = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapIcon = document.querySelector(".fa-right-left");

for (let select of dropdowns) {
    for (let currcode in countryList) {
        let option = document.createElement("option");
        option.value = currcode;
        option.innerText = currcode;

        if (select.name === "from" && currcode === "USD") option.selected = true;
        if (select.name === "to" && currcode === "INR") option.selected = true;

        select.append(option);
    }

    select.addEventListener("change", (e) => updateFlag(e.target));
}

const updateFlag = (element) => {
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countrycode}/flat/64.png`;
};

swapIcon.addEventListener("click", () => {
    let temp = fromcurr.value;
    fromcurr.value = tocurr.value;
    tocurr.value = temp;

    updateFlag(fromcurr);
    updateFlag(tocurr);
});

btn.addEventListener("click", async (e) => {
    e.preventDefault();

    btn.innerText = "Converting...";
    btn.disabled = true;

    let amount = document.querySelector(".amount input");
    let amountval = amount.value || 1;
    amount.value = amountval;

    const URL = `${base_url}/${fromcurr.value.toLowerCase()}.json`;
    const response = await fetch(URL);
    const data = await response.json();

    const rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    const finalamount = (amountval * rate).toFixed(2);

    msg.innerText = `${amountval} ${fromcurr.value} = ${finalamount} ${tocurr.value}`;

    btn.innerText = "Get Exchange Rate";
    btn.disabled = false;
});
