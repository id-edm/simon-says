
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

const keyMap = level.reduce((map, lvl) => {
  lvl.description.forEach((key) => {
    map[key.toUpperCase()] = key;
  });
  return map;
}, {});

console.log(keyMap)

const createGame = (levelGame = 'easy') => {
  const selectedLevel = level.find(level => level.name === levelGame);
  if (!selectedLevel) {
    console.error('Уровень сложности не найден.');
    return;
  }

  const containerApp = document.createElement('div');
  containerApp.classList.add('container__app');
  document.body.appendChild(containerApp);

  const containerTitle = document.createElement('div');
  containerTitle.classList.add('container__title');
  containerApp.appendChild(containerTitle);
  const title = document.createElement('h1');
  title.classList.add('title');
  title.textContent = ('Simon - Says');
  containerTitle.appendChild(title);

  const containerSettings = document.createElement('div');
  containerSettings.classList.add('container__settings');
  containerApp.appendChild(containerSettings);

  const choiceLevel = document.createElement('div');
  choiceLevel.classList.add('choice__level');
  containerSettings.appendChild(choiceLevel);

  level.forEach(level => {
    const inputId = `level-${level.name}`;
    const levelInput = document.createElement('input');
    levelInput.type = 'radio';
    levelInput.name = 'level';
    levelInput.id = inputId;
    levelInput.value = level.name;
    levelInput.classList.add('level__input');
    if (level.name === 'easy') {
      levelInput.checked = true;
    }

    const levelLabel = document.createElement('label');
    levelLabel.htmlFor = inputId;
    levelLabel.textContent = level.name.toUpperCase();
    levelLabel.classList.add('level__label');

    choiceLevel.appendChild(levelInput);
    choiceLevel.appendChild(levelLabel);

    levelInput.addEventListener('change', () => {
      if (levelInput.checked) {
        updateKeyboard(level.description);
        bindKeyboard();
      }
    });
  });

  const updateKeyboard = (symbols) => {
    containerKeyboard.innerHTML = '';
    symbols.forEach(symbol => {
      const button = document.createElement('button');
      button.textContent = symbol;
      button.classList.add('keyboard__button', 'btn-reset');
      containerKeyboard.appendChild(button);
    });
  };

  const containerOutputResult = document.createElement('div');
  containerOutputResult.classList.add('container__output');
  containerApp.appendChild(containerOutputResult);

  const outputResult = document.createElement('div');
  outputResult.classList.add('output__result');
  containerOutputResult.appendChild(outputResult);

  const outputLabel = document.createElement('label')
	outputLabel.setAttribute('for', 'sequence')
  outputLabel.classList.add('output__label')
	containerOutputResult.appendChild(outputLabel)

	const outputInput = document.createElement('input')
	outputInput.setAttribute('id', 'sequence')
	outputInput.setAttribute('type', 'text')
  outputInput.setAttribute('placeholder', 'Sequence result...');
	outputInput.setAttribute('readonly', true)
  outputInput.classList.add('output__input')
	containerOutputResult.appendChild(outputInput)

  const containerKeyboard = document.createElement('div');
  containerKeyboard.classList.add('container__keyboard');
  containerApp.appendChild(containerKeyboard);

  selectedLevel.description.forEach(symbol => {
    const button = document.createElement('button');
    button.textContent = symbol;
    button.classList.add('keyboard__button', 'btn-reset');
    containerKeyboard.appendChild(button);
  });

  const containerRoundCounter = document.createElement('div');
  containerRoundCounter.classList.add('container__round');
  containerApp.appendChild(containerRoundCounter);
  const roundCounter = document.createElement('span');
  roundCounter.classList.add('round__counter');
  roundCounter.textContent = ('Round 1/5')
  containerRoundCounter.appendChild(roundCounter);

  const containerControls = document.createElement('div');
  containerControls.classList.add('container__controls');
  containerApp.appendChild(containerControls);

  const buttonNames = ['Start', 'Repeat', 'New Game']

	buttonNames.forEach(name => {
		const button = document.createElement('button')
		button.classList.add('controls__button', 'btn-reset')
		button.textContent = name.toUpperCase()
		containerControls.appendChild(button)
	})

  const bindKeyboard = () => {
    const keyboardContainer = document.querySelector('.container__keyboard');

    if (!keyboardContainer) {
      console.error('Контейнер клавиатуры не найден.');
      return;
    }

    const buttonsKey = Array.from(keyboardContainer.querySelectorAll('.keyboard__button'));

    const getKeyCode = (key) => {
      let keyCode = key;
      if (keyCode.startsWith('Digit')) {
        keyCode = keyCode.slice(5);
      } else if (keyCode.startsWith('Key')) {
        keyCode = keyCode.slice(3);
      }
      return keyCode;
    };

    const handleKeyDown = (event) => {
      const keyCode = getKeyCode(event.code);
      console.log(keyCode);

      buttonsKey.forEach((button) => {
        if (button.textContent.toUpperCase() === keyCode) {
          button.classList.add('active');
        }
      });
    };

    const handleKeyUp = (event) => {
      const keyCode = getKeyCode(event.code);
      console.log(keyCode);

      buttonsKey.forEach((button) => {
        if (button.textContent.toUpperCase() === keyCode) {
          button.classList.remove('active');
        }
      });
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
  };

  bindKeyboard();
};

createGame();
