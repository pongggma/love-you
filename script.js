
// VARIABLES

let uploadedImages = [];

let currentPage = 0;

let board = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
];

let gameOver = false;



// ELEMENTS


const imageInput =
    document.getElementById("imageInput");

const previewContainer =
    document.getElementById("previewContainer");

const fileStatus =
    document.getElementById("fileStatus");

const startButton =
    document.getElementById("startButton");

const nextButton =
    document.getElementById("nextButton");

const uploadPage =
    document.getElementById("uploadPage");

const photoPage =
    document.getElementById("photoPage");

const gamePage =
    document.getElementById("gamePage");

const lovePage =
    document.getElementById("lovePage");

const finalPage =
    document.getElementById("finalPage");

const photo =
    document.getElementById("photo");

const question =
    document.getElementById("question");

const currentNumber =
    document.getElementById("currentNumber");

const gameStatus =
    document.getElementById("gameStatus");

const finalGallery =
    document.getElementById("finalGallery");

const yesButton =
    document.getElementById("yesButton");

const noButton =
    document.getElementById("noButton");

const restartGame =
    document.getElementById("restartGame");

const cells =
    document.querySelectorAll(
        ".board button"
    );

// QUESTIONS
const questions = [

    "ອະນີ້ຮູບຫລໍ ພໍໃຊ້ໄດ້ໆ😊",

    "ຮູບນີ້ ກະພໍມີໂອກາດເຮັດໃຫ້ຄົນໃຈເຕັ້ນຢູ່ນະເນີ້ຍ😳",

    "ໃນຮູບ ຍິ້ມຢູ່ລືປ່າວວວ ຫລືກຳລັງຍິ້ມຕອນກົດ 5555 ",

    "ຮູບນີ້ພີ້ ແອບຫວງນະ 🤨🤨🤨",

    "ຖ້າອ້າຍບອກວ່າ ຫນ້າຮັກກຈະເຊື່ອບໍ? 🫠😳",

    "ຢາກພາໄປກິນເຂົ້າ ບໍ່ຊວນຢາກລັກພາໂຕ🍜😛",

    "ສຸດທ້າຍ... ອ້າຍວ່າພໍໃຊ້ໄດ້😁😁 ❤️"

];


// ========================================
// READ IMAGE
// ========================================

function readImage(file) {

    return new Promise(
        (resolve, reject) => {

            const reader =
                new FileReader();

            reader.onload = () => {

                resolve(
                    reader.result
                );

            };

            reader.onerror = () => {

                reject(
                    new Error(
                        "Cannot read image"
                    )
                );

            };

            reader.readAsDataURL(file);

        }
    );

}



// UPLOAD


imageInput.addEventListener(
    "change",
    async function () {

        const files =
            Array.from(this.files);


        uploadedImages = [];

        previewContainer.innerHTML = "";

        startButton.disabled = true;


        if (files.length !== 7) {

            fileStatus.textContent =
                `ກະລຸນາເລືອກ 7 ຮູບ
                (ເລືອກ ${files.length} ຮູບ)`;

            this.value = "";

            return;
        }


        fileStatus.textContent =
            "ກຳລັງໂຫຼດຮູບ...";


        try {

            uploadedImages =
                await Promise.all(
                    files.map(
                        file =>
                            readImage(file)
                    )
                );


            uploadedImages.forEach(
                (image, index) => {

                    const item =
                        document.createElement(
                            "div"
                        );

                    item.className =
                        "preview-item";


                    const img =
                        document.createElement(
                            "img"
                        );

                    img.src = image;


                    const number =
                        document.createElement(
                            "div"
                        );

                    number.className =
                        "photo-number";

                    number.textContent =
                        "#" + (index + 1);


                    item.appendChild(img);

                    item.appendChild(number);

                    previewContainer.appendChild(
                        item
                    );

                }
            );


            fileStatus.textContent =
                "✅ ຄົບ 7 ຮູບແລ້ວ ❤️";


            startButton.disabled = false;

        }

        catch (error) {

            console.error(error);

            fileStatus.textContent =
                "❌ ອ່ານຮູບບໍ່ສຳເລັດ";

            uploadedImages = [];

        }

    }
);



// START


startButton.addEventListener(
    "click",
    function () {

        if (
            uploadedImages.length !== 7
        ) {

            return;
        }


        currentPage = 0;


        uploadPage.classList.remove(
            "active"
        );


        photoPage.classList.add(
            "active"
        );


        showPhoto();

    }
);



// SHOW PHOTO


function showPhoto() {

    photo.src =
        uploadedImages[currentPage];


    question.textContent =
        questions[currentPage];


    currentNumber.textContent =
        currentPage + 1;


    photo.style.opacity = "0";

    setTimeout(() => {

        photo.style.opacity = "1";

    }, 100);

}


// NEXT PHOTO


function nextPhoto() {

    currentPage++;


    if (
        currentPage < 7
    ) {

        showPhoto();

    }

    else {

      
        photoPage.classList.remove(
            "active"
        );

        gamePage.classList.add(
            "active"
        );

        resetGame();

    }

}



// NEXT BUTTON

nextButton.addEventListener(
    "click",
    nextPhoto
);



// ENTER KEY


document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !== "Enter"
        ) {

            return;
        }


        if (
            uploadPage.classList.contains(
                "active"
            )
        ) {

            if (
                uploadedImages.length === 7
            ) {

                startButton.click();

            }

            return;
        }


        if (
            photoPage.classList.contains(
                "active"
            )
        ) {

            nextPhoto();

        }

    }
);



// XO


cells.forEach(
    cell => {

        cell.addEventListener(
            "click",
            function () {

                const index =
                    Number(
                        this.dataset.cell
                    );


                playerMove(index);

            }
        );

    }
);



// PLAYER MOVE

function playerMove(index) {

    if (
        board[index] !== "" ||
        gameOver
    ) {

        return;
    }


    board[index] = "O";

    updateBoard();


    if (
        checkWinner("O")
    ) {

        gameOver = true;

        gameStatus.textContent =
            "🎉 ນ້ອງຊະນະ !";

        return;

    }


    if (
        board.every(
            cell => cell !== ""
        )
    ) {

        gameOver = true;

        gameStatus.textContent =
            "😳 ສະເໝີ!";

        return;

    }


    gameStatus.textContent =
        "🤖 ອ້າຍ ກຳລັງຄິດ...";


    setTimeout(
        aiMove,
        500
    );

}



// AI MOVE


function aiMove() {

    if (gameOver) {
        return;
    }


    // 1. Try to win
    let move =
        findWinningMove("X");


    // 2. Block player
    if (move === -1) {

        move =
            findWinningMove("O");

    }


    // 3. Center
    if (
        move === -1 &&
        board[4] === ""
    ) {

        move = 4;

    }



    if (move === -1) {

        const corners =
            [0, 2, 6, 8];

        const available =
            corners.filter(
                i => board[i] === ""
            );


        if (
            available.length > 0
        ) {

            move =
                available[
                    Math.floor(
                        Math.random() *
                        available.length
                    )
                ];

        }

    }



    if (move === -1) {

        const available =
            board
                .map(
                    (value, index) =>
                        value === ""
                            ? index
                            : -1
                )
                .filter(
                    index => index !== -1
                );


        if (
            available.length > 0
        ) {

            move =
                available[
                    Math.floor(
                        Math.random() *
                        available.length
                    )
                ];

        }

    }


    if (move !== -1) {

        board[move] = "X";

    }


    updateBoard();


    if (
        checkWinner("X")
    ) {

        gameOver = true;

        gameStatus.textContent =
            "😈 ອ້າຍຊະນະແລ້ວ!";


        setTimeout(
            showLovePage,
            1000
        );

        return;

    }


    if (
        board.every(
            cell => cell !== ""
        )
    ) {

        gameOver = true;

        gameStatus.textContent =
            "😳 ສະເໝີ!";

        return;

    }


    gameStatus.textContent =
        "ເຖິງຕາຂອງນ້ອງ❤️";

}



// FIND WINNING MOVE


function findWinningMove(player) {

    const lines = [

        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]

    ];


    for (
        const line of lines
    ) {

        const [
            a,
            b,
            c
        ] = line;


        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === ""
        ) {

            return c;

        }


        if (
            board[a] === player &&
            board[c] === player &&
            board[b] === ""
        ) {

            return b;

        }


        if (
            board[b] === player &&
            board[c] === player &&
            board[a] === ""
        ) {

            return a;

        }

    }


    return -1;

}



// CHECK WINNER

function checkWinner(player) {

    const lines = [

        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]

    ];


    return lines.some(
        line =>
            line.every(
                index =>
                    board[index] === player
            )
    );

}



// UPDATE BOARD


function updateBoard() {

    cells.forEach(
        (cell, index) => {

            cell.textContent =
                board[index];

        }
    );

}

// RESET GAME


function resetGame() {

    board = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];

    gameOver = false;


    cells.forEach(
        cell => {

            cell.textContent = "";

        }
    );


    gameStatus.textContent =
        "ເລືອກຊ່ອງຂອງນ້ອງ ❤️";

}
// RESTART


restartGame.addEventListener(
    "click",
    resetGame
);



// LOVE PAGE


function showLovePage() {

    gamePage.classList.remove(
        "active"
    );

    lovePage.classList.add(
        "active"
    );

}



// YES

yesButton.addEventListener(
    "click",
    function () {

        lovePage.classList.remove(
            "active"
        );

        finalPage.classList.add(
            "active"
        );

        createFinalGallery();

    }
);


// NO


noButton.addEventListener(
    "click",
    function () {

        this.textContent =
            "ແນ່ໃຈບໍ? 😳";

    }
);



// FINAL GALLERY


function createFinalGallery() {

    finalGallery.innerHTML = "";


    uploadedImages.forEach(
        (image, index) => {

            const img =
                document.createElement(
                    "img"
                );


            img.src = image;

            img.className =
                "final-photo";

            img.alt =
                "Photo " + (index + 1);


            finalGallery.appendChild(
                img
            );

        }
    );

}

// FLOATING HEARTS


const heartsContainer =
    document.querySelector(".hearts");


function createHeart() {

    const heart =
        document.createElement("div");


    heart.className =
        "heart";


    heart.textContent =
        Math.random() > 0.5
            ? "❤️"
            : "💕";


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        15 +
        Math.random() * 25 +
        "px";


    heart.style.animationDuration =
        5 +
        Math.random() * 8 +
        "s";


    heartsContainer.appendChild(
        heart
    );


    setTimeout(
        () => {

            heart.remove();

        },
        13000
    );

}


setInterval(
    createHeart,
    700
);
