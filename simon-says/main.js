
const level = [
    {
        description: 'easy',
        answer: ['0','1','2','3','4','5','6','7','8','9']
    },
    {
        description: 'medium',
        answer: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
    },
    {
        description: 'hard',
        answer: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
    }
]

const createGame = (levelGame) => {
    const selectedLevel = level.find(level => level.description === levelGame);
    if (!selectedLevel) {
        console.error('Уровень сложности не найден.');
        return;
    }

    const containerApp = document.createElement('div');
    containerApp.classList.add('container__app');
    document.body.appendChild(containerApp);

    const containerKeyboard = document.createElement('div');
    containerKeyboard.classList.add('container__keyboard');
    containerApp.appendChild(containerKeyboard);

    selectedLevel.answer.forEach(symbol => {
        const button = document.createElement('button');
        button.textContent = symbol;
        button.classList.add('keyboard__button');
        containerKeyboard.appendChild(button);
    });
};

createGame('medium');
