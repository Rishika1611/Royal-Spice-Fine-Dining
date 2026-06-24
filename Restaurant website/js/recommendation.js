const oracleForm =
document.getElementById("oracleForm");

const result =
document.getElementById(
"recommendationResult"
);

if(oracleForm){

    oracleForm.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const diet =
        document.getElementById("diet")
        .value;

        const spice =
        document.getElementById("spice")
        .value;

        const meal =
        document.getElementById("meal")
        .value;

        let recommendation =
        "Chef's Surprise Platter";

        // Vegetarian

        if(
            diet === "Vegetarian" &&
            spice === "Mild" &&
            meal === "Light"
        ){

            recommendation =
            "🌿 Royal Garden Salad";

        }

        else if(
            diet === "Vegetarian" &&
            spice === "Medium" &&
            meal === "Feast"
        ){

            recommendation =
            "🔥 Maharaja Paneer Feast";

        }

        else if(
            diet === "Vegetarian" &&
            spice === "Hot"
        ){

            recommendation =
            "🌶️ Inferno Veg Delight";

        }

        // Non Veg

        else if(
            diet === "Non-Vegetarian" &&
            spice === "Mild"
        ){

            recommendation =
            "🐟 Ocean King's Grilled Salmon";

        }

        else if(
            diet === "Non-Vegetarian" &&
            spice === "Medium"
        ){

            recommendation =
            "🍗 Royal Herb Chicken";

        }

        else if(
            diet === "Non-Vegetarian" &&
            spice === "Hot"
        ){

            recommendation =
            "🔥 Dragon Spice Lamb";

        }

        // Feast Upgrade

        if(
            meal === "Feast"
        ){

            recommendation +=
            " + Golden Dessert Platter";

        }

        result.innerHTML = `

        <div class="oracle-result-card">

            <h3>
            👑 Tonight's Royal Recommendation
            </h3>

            <p>
            ${recommendation}
            </p>

        </div>

        `;

    });

}