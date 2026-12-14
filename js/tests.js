let stage1Page = 1;
let stage2Page = 1;
let stage3Page = 1;

function changePage(stage, amount) {
    if (stage === 1) {
        stage1Page = stage1Page + amount;

        if (stage1Page < 1) {
            stage1Page = 1;
        }
        if (stage1Page > 7) {
            stage1Page = 7;
        }

        document.getElementById("stage-1-image").src =
            "../assets/images/stages/stage-1/page-" + stage1Page + ".jpg";
        document.getElementById("stage-1-image").alt =
            "Stage 1 report, page " + stage1Page;
        document.getElementById("stage-1-counter").textContent =
            "Page " + stage1Page + " of 7";
    }

    if (stage === 2) {
        stage2Page = stage2Page + amount;

        if (stage2Page < 1) {
            stage2Page = 1;
        }
        if (stage2Page > 5) {
            stage2Page = 5;
        }

        document.getElementById("stage-2-image").src =
            "../assets/images/stages/stage-2/page-" + stage2Page + ".jpg";
        document.getElementById("stage-2-image").alt =
            "Stage 2 report, page " + stage2Page;
        document.getElementById("stage-2-counter").textContent =
            "Page " + stage2Page + " of 5";
    }

    if (stage === 3) {
        stage3Page = stage3Page + amount;

        if (stage3Page < 1) {
            stage3Page = 1;
        }
        if (stage3Page > 5) {
            stage3Page = 5;
        }

        document.getElementById("stage-3-image").src =
            "../assets/images/stages/stage-3/page-" + stage3Page + ".jpg";
        document.getElementById("stage-3-image").alt =
            "Stage 3 report, page " + stage3Page;
        document.getElementById("stage-3-counter").textContent =
            "Page " + stage3Page + " of 5";
    }
}
