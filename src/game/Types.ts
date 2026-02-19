enum Color {
    White = 'white',
    Black = 'black',
}

type Player = {
    username: string;
    rating: number;
    color: Color;
};

type Move = {
    from: string; // e.g., "e2"
    to: string;   // e.g., "e4"
    piece: string;
};

type GameState = {
    board: string[][]; // 8x8 board
    turn: 'white' | 'black';
    players: [Player, Player];
    moves: Move[];
};