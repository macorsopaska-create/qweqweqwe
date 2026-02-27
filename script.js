<script>
(function () {

    let countryCode = null;
    let detectionFinished = false;

    // ===== COUNTRY → OFFER MAP =====
    const offerMap = {
        FR: "https://www.ds88trk.com/3LPDKC1/6DRR5RG/?sub2=TookLush",
        DE: "https://www.ds88trk.com/3LPDKC1/DE_LINK/?sub2=EllaPuppy",
        LU: "https://www.ds88trk.com/3LPDKC1/LU_LINK/?sub2=EllaPuppy",
        GR: "https://www.ds88trk.com/3LPDKC1/GR_LINK/?sub2=EllaPuppy",
        HU: "https://www.ds88trk.com/3LPDKC1/HU_LINK/?sub2=EllaPuppy",
        IT: "https://www.ds88trk.com/3LPDKC1/IT_LINK/?sub2=EllaPuppy"
        ES: "https://www.ds88trk.com/3LPDKC1/4S5Z3F2/?sub2=TookLush";
    };

    // ===== DEFAULT FALLBACK OFFER =====
    const defaultOffer = "https://www.ds88trk.com/3LPDKC1/DEFAULT_LINK/?sub2=EllaPuppy";

    // ===== COUNTRY DETECTION =====
    async function detectCountry() {
        try {
            const response = await fetch("https://api.country.is");
            const data = await response.json();

            if (data && data.country) {
                countryCode = data.country;
                console.log("Detected country:", countryCode);
            }

        } catch (error) {
            console.error("Country detection failed:", error);
        } finally {
            detectionFinished = true;
        }
    }

    // Run detection immediately
    detectCountry();

    // ===== BUTTON CLICK HANDLER =====
    document.addEventListener("DOMContentLoaded", function () {

        const button = document.getElementById("clickButton");
        if (!button) return;

        button.addEventListener("click", function () {

            // If detection not finished yet → send to fallback
            if (!detectionFinished) {
                window.location.href = defaultOffer;
                return;
            }

            // If country exists in map → redirect
            if (countryCode && offerMap[countryCode]) {
                window.location.href = offerMap[countryCode];
            } else {
                window.location.href = defaultOffer;
            }

        });

    });

})();
</script>