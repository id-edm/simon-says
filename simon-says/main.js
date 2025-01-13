// уровень
const level = [
	{
		name: 'easy',
		description: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
	},
	{
		name: 'medium',
		description: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N', 'M']
	},
	{
		name: 'hard',
		description: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N', 'M']
	}
]

const sound = {
	tracks: [
		{
			play: 'start',
			sound: 'assets/sound/start.mp3',
		},
		{
			play: 'you-win',
			sound: 'assets/sound/you-win.mp3',
		},
		{
			play: 'game-over',
			sound: 'assets/sound/game-over.mp3',
		},
		{
			play: 'keydown',
			sound: 'assets/sound/keydown.mp3',
		},	
	]
};

function playSound(soundName) {
	const track = sound.tracks.find(track => track.play === soundName);

	if (track) {
			const audio = new Audio(track.sound);
			audio.play();
	} else {
			console.log('Звук не найден:', soundName);
	}
}

// главная функция рендеринга игры
const createGame = () => {

	const gameLavel = "easy";
	const selectedLevel = level.find(level => level.name === gameLavel);
	let currentDescriptionLevel = selectedLevel.description;

	// конетейнер приложения
	const containerApp = document.createElement("div");
	containerApp.classList.add("container__app");
	document.body.appendChild(containerApp);

	// конетейнер заголовка
	const containerTitle = document.createElement("div");
	containerTitle.classList.add("container__title");
	containerApp.appendChild(containerTitle);
	const title = document.createElement("h1");
	title.classList.add("title");
	title.textContent = "Simon - Says";
	containerTitle.appendChild(title);

	// const containerSubTitle = document.createElement("div");
	// containerSubTitle.classList.add("container__subtitle");
	// containerApp.appendChild(containerSubTitle);
	// const subtitle = document.createElement("h5");
	// title.classList.add("subtitle");
	// title.textContent = "I didn't manage to finish the app. If possible, please check it a bit later. Thank you for understanding.";
	// containerSubTitle.appendChild(subtitle);

	// конетейнер настроек
	const containerSettings = document.createElement("div");
	containerSettings.classList.add("container__settings");
	containerApp.appendChild(containerSettings);

	// выбор уровня
	const choiceLevel = document.createElement("div");
	choiceLevel.classList.add("choice__level");
	containerSettings.appendChild(choiceLevel);

	let isGameStart = false;
	// let isFirstGame = true;

	level.forEach(level => {
		const inputId = `level-${level.name}`;
		const levelInput = document.createElement("input");
		levelInput.type = "radio";
		levelInput.name = "level";
		levelInput.id = inputId;
		levelInput.value = level.name;
		levelInput.classList.add("level__input");
		choiceLevel.appendChild(levelInput);

		if (level.name === "easy") {
			levelInput.checked = true;
		}

		const levelLabel = document.createElement("label");
		levelLabel.htmlFor = inputId;
		levelLabel.textContent = level.name.toUpperCase();
		levelLabel.classList.add("level__label");
		choiceLevel.appendChild(levelLabel);

		levelInput.addEventListener("change", () => {
			if (levelInput.checked) {
				currentDescriptionLevel = level.description;
				console.log(`Уровень выбран: ${level.name}`);
				updateKeyboard(currentDescriptionLevel);
				bindKeyboard();
			}
		})
		
		let isFirstGame = true;
		// eсли это первый запуск игры, разрешаем выбирать только "easy"
		if (isFirstGame && level.name !== "easy") {
			levelInput.disabled = true;
			levelLabel.classList.add("disabled");
		}
	})

	// блокировка выбора уровня при нажатии кнопки start
	const pressBtnTolockLevel = () => {
		const levelInputs = document.querySelectorAll(".level__input");
		const levelLabels = document.querySelectorAll(".level__label");

		levelInputs.forEach(input => {
			if (!input.checked) {
				input.disabled = true;
				input.classList.add("disabled");
			}
		});

		levelLabels.forEach(label => {
			if (!label.previousElementSibling.checked) {
				label.classList.add("disabled");
			} else {
				label.classList.remove("disabled");
			}
		});
	}

	// контейнер вывода результата
	const containerOutputResult = document.createElement("div");
	containerOutputResult.classList.add("container__output");
	containerApp.appendChild(containerOutputResult);

	// результат
	const outputResult = document.createElement("div");
	outputResult.classList.add("output__result");
	containerOutputResult.appendChild(outputResult);

	const outputLabel = document.createElement("label");
	outputLabel.setAttribute("for", "sequence");
	outputLabel.classList.add("output__label");
	containerOutputResult.appendChild(outputLabel);

	const outputInput = document.createElement("input");
	outputInput.setAttribute("id", "sequence");
	outputInput.setAttribute("type", "text");
	outputInput.setAttribute("placeholder", "Sequence result...");
	outputInput.setAttribute("readonly", true);
	outputInput.classList.add("output__input");
	containerOutputResult.appendChild(outputInput);

	const updateOutputResult = (sequence) => {
    const formattedSequence = sequence.join(' '); 
    outputInput.value = formattedSequence; 
};

	// контейнер клавиатуры
	const containerKeyboard = document.createElement("div")
	containerKeyboard.classList.add("container__keyboard")
	containerApp.appendChild(containerKeyboard)

	const createKeyboardButtons = (symbols) => {
		containerKeyboard.innerHTML = '';
		symbols.forEach(symbol => {
			const button = document.createElement("button");
			button.textContent = symbol;
			button.classList.add("keyboard__button", "btn-reset");
			button.setAttribute("tabindex", "-1");
			button.addEventListener('keydown', (event) => {
				if (event.key === ' ' || event.key === 'Spacebar') {
					event.preventDefault(); 
				}
			});

			containerKeyboard.appendChild(button);
		});
	};
	
	createKeyboardButtons(currentDescriptionLevel);
	
	const updateKeyboard = (symbols) => {
		createKeyboardButtons(symbols);
	};

	// контейнер счетчика раундов
	let currentRound = 1; 
	const maxRounds = 5;

	const containerRoundCounter = document.createElement("div");
	containerRoundCounter.classList.add("container__round");
	containerApp.appendChild(containerRoundCounter);
	const roundCounter = document.createElement("span");
	roundCounter.classList.add("round__counter");
	roundCounter.textContent = `Round ${currentRound}/${maxRounds}`;
	containerRoundCounter.appendChild(roundCounter);

	const updateRoundCounter = () => {
		roundCounter.textContent = `Round ${currentRound}/${maxRounds}`;
	};

	// контейнер кнопок
	const containerControls = document.createElement("div");
	containerControls.classList.add("container__controls");
	containerApp.appendChild(containerControls);

	const buttonNames = ["Start", "Repeat Seq","Next", "New Game"];
	let currentBtn = [];

	buttonNames.forEach(name => {
		const button = document.createElement("button");
		button.classList.add("controls__button", "btn-reset");
		button.style.display = name === "Start" ? "flex" : "none";
		button.textContent = name.toUpperCase();
		containerControls.appendChild(button);
		currentBtn.push(button);
	})

	currentBtn[0].addEventListener("click", () => {
		currentSequence = generatorSequence(currentDescriptionLevel);
		showSequence(currentSequence)
		currentBtn[0].style.display = "none";
		currentBtn[1].style.display = "flex";
		currentBtn[2].style.display = "none";
		currentBtn[3].style.display = "flex";
		console.log("Игра началась!");
		pressBtnTolockLevel();
	})

	// объединение клавиатур
	const bindKeyboard = () => {
		const buttonsKey = document.querySelectorAll(".keyboard__button");

		const getKeyCode = (key) => {
			let keyCode = key;
			if (keyCode.startsWith("Digit")) {
				keyCode = keyCode.slice(5);
			} else if (keyCode.startsWith("Key")) {
				keyCode = keyCode.slice(3);
			}
			return keyCode;
		}

		const handleKeyDown = (event) => {
			const keyCode = getKeyCode(event.code);
			buttonsKey.forEach(button => {
				if (button.textContent.toUpperCase() === keyCode) {
					button.classList.add("active");
				}
			})
		}

		const handleKeyUp = (event) => {
			const keyCode = getKeyCode(event.code);
			buttonsKey.forEach(button => {
				if (button.textContent.toUpperCase() === keyCode) {
					button.classList.remove("active");
				}
			})
		}

		document.addEventListener("keydown", handleKeyDown);
		document.addEventListener("keyup", handleKeyUp);
	}

	bindKeyboard();

	const simulateTypingKeyboard = (symbol) => {
		const buttons = document.querySelectorAll(".keyboard__button");
		let button;

		for (let i = 0; i < buttons.length; i++) {
			if (buttons[i].textContent === symbol) {
				button = buttons[i];
				break;
			}
		}

		if (button) {
			let startTime = performance.now();
			let isActive = false;

			const animateKeyPress = (currentTime) => {
				if (!isActive && currentTime - startTime >= 0) {
					button.classList.add("active");
					isActive = true;
				}
				if (isActive && currentTime - startTime >= 500) {
					button.classList.remove("active");
				}
				if (isActive && currentTime - startTime >= 500) {
					return;
				}

				requestAnimationFrame(animateKeyPress);
			};

			requestAnimationFrame(animateKeyPress);
		}
	};

	let currentSequence = [];
	console.log(currentSequence)
	let userSequence = [];
	let wrongSequences = [];
	let sequenceLength = 2;

	//  функция генерации последовательности
	const generatorSequence = (symbols, length = 2) => {
		let sequence = [];
		
		for (let i = 0; i < length; i++) {
			const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
			sequence.push(randomSymbol);
		}
		return sequence;
	};

	const handleUserInput = (inputSymbol) => {
		userSequence.push(inputSymbol);
		console.log(`Введённая последовательность: ${userSequence.join('')}`);
		if (userSequence.length === currentSequence.length) {
			checkSequence();
		}
	};

	document.querySelectorAll(".keyboard__button").forEach(button => {
    button.addEventListener("click", (event) => {
        const inputSymbol = event.target.textContent.toUpperCase();
        if (currentSequence.includes(inputSymbol)) {
					outputInput.value = inputSymbol;
					if (userSequence.length === currentSequence.length) {
						userSequence = []; 
				}
        } else {
            outputInput.value = '';
            playSound('game-over');
            console.log('Ошибка! Неправильная клавиша!');
            userSequence = [];
        }

        playSound('keydown');
        handleUserInput(inputSymbol);
    });
});

document.addEventListener("click", () => {
	if (JSON.stringify(userSequence) === JSON.stringify(currentSequence)) {
			outputInput.value = userSequence.join('');
	} else {
			outputInput.value = '';
	}
});

	document.addEventListener("keydown", (event) => {
    const inputSymbol = event.key.toUpperCase();
    if (event.repeat) return;
    if (currentSequence.includes(inputSymbol)) {
        outputInput.value = inputSymbol;
				if (userSequence.length === currentSequence.length) {
					userSequence = []; 
			}
    } else {
			outputInput.value = '';
			playSound('game-over');
			console.log('Ошибка! Неправильная клавиша!');
			userSequence = [];
	}
		playSound('keydown');
    handleUserInput(inputSymbol); 
});

document.addEventListener("keyup", () => {
    if (JSON.stringify(userSequence) === JSON.stringify(currentSequence)) {
        outputInput.value = userSequence.join('');
    } else {
        outputInput.value = '';
    }
});

	const checkSequence = () => {
		if (JSON.stringify(currentSequence) === JSON.stringify(userSequence)) {
			console.log("Правильно! Последовательность совпала!");
			outputInput.value = userSequence.join('');
			sequenceLength += 2;
			currentRound = currentRound < 5 ? currentRound + 1 : 5;
			currentBtn[2].style.display = currentRound < 5 ? "flex" : "none";
			currentBtn[1].style.display = currentRound < 5 ? "none" : "flex";
			if (currentRound === 5) {
				currentBtn[1].classList.add("disabled");
			}
			playSound('you-win');
		} else {
			wrongSequences.push(userSequence.join(''));
			console.log(wrongSequences)
			playSound('game-over');
		}
	};

	currentBtn[2].addEventListener("click", () => {
		currentSequence = generatorSequence(currentDescriptionLevel, sequenceLength);
		showSequence(currentSequence);
		userSequence = [];
		outputInput.value = '';
		updateRoundCounter();
		currentBtn[2].style.display = "none";
		currentBtn[1].style.display = "flex";
		currentBtn[1].disabled = false;
		currentBtn[1].classList.remove("disabled");
	});

	currentBtn[3].addEventListener("click", () => {
    newGame();
});

	currentBtn[1].addEventListener("click", () => {
		wrongSequences = [];
		userSequence = [];
		showSequence(currentSequence)
	});

	currentBtn[1].addEventListener("click", () => {
		if (currentSequence.length > 0) {
			currentBtn[1].disabled = true;
			currentBtn[1].classList.add("disabled");
		}
	});

	const showSequence = (sequence) => {
		console.log(`Последовательность: ${sequence.join('')}`);
		let index = 0;
		const interval = 1000;
		const startTime = performance.now();

		const displaySymbol = (currentTime) => {
			if (index < sequence.length) {
				const elapsed = currentTime - startTime;
				if (elapsed >= index * interval) {
					simulateTypingKeyboard(sequence[index], 200);
					playSound('keydown');
					index++;
				}

				requestAnimationFrame(displaySymbol);
			}
		};

		requestAnimationFrame(displaySymbol);
	};

	function newGame() {
		sequenceLength = 2
		userSequence = [];
		currentSequence = [];
		outputInput.value = '';
		currentRound = 1;
		updateRoundCounter();
		currentBtn[0].style.display = "flex";
		currentBtn[1].style.display = "none";
		currentBtn[1].classList.remove("disabled");
		currentBtn[2].style.display = "none";
		currentBtn[3].style.display = "none";
	}
}

createGame();
