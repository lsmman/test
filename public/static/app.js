// 테트리스 게임 로직
class Tetris {
    constructor() {
        this.canvas = document.getElementById('tetris');
        this.ctx = this.canvas.getContext('2d');
        this.nextCanvas = document.getElementById('nextPiece');
        this.nextCtx = this.nextCanvas.getContext('2d');
        
        // 게임 설정
        this.COLS = 10;
        this.ROWS = 20;
        this.BLOCK_SIZE = 30;
        
        // 테트로미노 모양 정의 (I, O, T, S, Z, J, L)
        this.PIECES = {
            'I': [[1,1,1,1]],
            'O': [[1,1], [1,1]],
            'T': [[0,1,0], [1,1,1]],
            'S': [[0,1,1], [1,1,0]],
            'Z': [[1,1,0], [0,1,1]],
            'J': [[1,0,0], [1,1,1]],
            'L': [[0,0,1], [1,1,1]]
        };
        
        // 블록 색상
        this.COLORS = {
            'I': '#00f0f0',
            'O': '#f0f000',
            'T': '#a000f0',
            'S': '#00f000',
            'Z': '#f00000',
            'J': '#0000f0',
            'L': '#f0a000'
        };
        
        this.init();
    }
    
    init() {
        this.board = Array(this.ROWS).fill().map(() => Array(this.COLS).fill(0));
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.gameOver = false;
        this.paused = false;
        this.running = false;
        
        this.currentPiece = null;
        this.nextPiece = null;
        
        this.dropCounter = 0;
        this.dropInterval = 1000;
        this.lastTime = 0;
        
        this.highScore = parseInt(localStorage.getItem('tetrisHighScore')) || 0;
        
        this.setupControls();
        this.updateDisplay();
        this.drawBoard();
    }
    
    setupControls() {
        // 키보드 이벤트
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // 버튼 이벤트
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        
        // 모바일 컨트롤
        document.getElementById('leftBtn')?.addEventListener('click', () => this.move(-1));
        document.getElementById('rightBtn')?.addEventListener('click', () => this.move(1));
        document.getElementById('downBtn')?.addEventListener('click', () => this.drop());
        document.getElementById('rotateBtn')?.addEventListener('click', () => this.rotate());
    }
    
    handleKeyPress(e) {
        if (!this.running || this.paused || this.gameOver) {
            if (e.key === 'r' || e.key === 'R') this.reset();
            if (e.key === 'p' || e.key === 'P') this.togglePause();
            return;
        }
        
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.move(-1);
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.move(1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.drop();
                break;
            case 'ArrowUp':
            case ' ':
                e.preventDefault();
                this.rotate();
                break;
            case 'p':
            case 'P':
                this.togglePause();
                break;
            case 'r':
            case 'R':
                this.reset();
                break;
        }
    }
    
    start() {
        if (this.running) return;
        
        this.running = true;
        this.gameOver = false;
        this.paused = false;
        
        this.currentPiece = this.createPiece();
        this.nextPiece = this.createPiece();
        
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        
        this.lastTime = performance.now();
        this.gameLoop(this.lastTime);
    }
    
    togglePause() {
        if (!this.running || this.gameOver) return;
        
        this.paused = !this.paused;
        const pauseBtn = document.getElementById('pauseBtn');
        
        if (this.paused) {
            pauseBtn.innerHTML = '<i class="fas fa-play mr-2"></i>계속';
        } else {
            pauseBtn.innerHTML = '<i class="fas fa-pause mr-2"></i>일시정지';
            this.lastTime = performance.now();
            this.gameLoop(this.lastTime);
        }
    }
    
    reset() {
        if (this.running && !confirm('정말 새 게임을 시작하시겠습니까?')) {
            return;
        }
        
        this.init();
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
    }
    
    createPiece() {
        const types = Object.keys(this.PIECES);
        const type = types[Math.floor(Math.random() * types.length)];
        
        return {
            type: type,
            shape: this.PIECES[type],
            color: this.COLORS[type],
            x: Math.floor(this.COLS / 2) - Math.floor(this.PIECES[type][0].length / 2),
            y: 0
        };
    }
    
    gameLoop(time) {
        if (!this.running || this.paused || this.gameOver) return;
        
        const deltaTime = time - this.lastTime;
        this.lastTime = time;
        
        this.dropCounter += deltaTime;
        
        if (this.dropCounter > this.dropInterval) {
            this.moveDown();
            this.dropCounter = 0;
        }
        
        this.draw();
        requestAnimationFrame((t) => this.gameLoop(t));
    }
    
    move(dir) {
        this.currentPiece.x += dir;
        if (this.checkCollision()) {
            this.currentPiece.x -= dir;
        }
    }
    
    moveDown() {
        this.currentPiece.y++;
        if (this.checkCollision()) {
            this.currentPiece.y--;
            this.lockPiece();
            this.clearLines();
            this.currentPiece = this.nextPiece;
            this.nextPiece = this.createPiece();
            
            if (this.checkCollision()) {
                this.endGame();
            }
        }
    }
    
    drop() {
        while (!this.checkCollision()) {
            this.currentPiece.y++;
        }
        this.currentPiece.y--;
        this.lockPiece();
        this.clearLines();
        this.currentPiece = this.nextPiece;
        this.nextPiece = this.createPiece();
        
        if (this.checkCollision()) {
            this.endGame();
        }
    }
    
    rotate() {
        const shape = this.currentPiece.shape;
        const rotated = shape[0].map((_, i) => 
            shape.map(row => row[i]).reverse()
        );
        
        const prevShape = this.currentPiece.shape;
        this.currentPiece.shape = rotated;
        
        if (this.checkCollision()) {
            this.currentPiece.shape = prevShape;
        }
    }
    
    checkCollision() {
        const shape = this.currentPiece.shape;
        
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    const newX = this.currentPiece.x + x;
                    const newY = this.currentPiece.y + y;
                    
                    if (newX < 0 || newX >= this.COLS || newY >= this.ROWS) {
                        return true;
                    }
                    
                    if (newY >= 0 && this.board[newY][newX]) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }
    
    lockPiece() {
        const shape = this.currentPiece.shape;
        
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    const boardY = this.currentPiece.y + y;
                    const boardX = this.currentPiece.x + x;
                    
                    if (boardY >= 0) {
                        this.board[boardY][boardX] = this.currentPiece.color;
                    }
                }
            }
        }
    }
    
    clearLines() {
        let linesCleared = 0;
        
        for (let y = this.ROWS - 1; y >= 0; y--) {
            if (this.board[y].every(cell => cell !== 0)) {
                this.board.splice(y, 1);
                this.board.unshift(Array(this.COLS).fill(0));
                linesCleared++;
                y++;
            }
        }
        
        if (linesCleared > 0) {
            this.lines += linesCleared;
            
            // 점수 계산 (1줄: 100, 2줄: 300, 3줄: 500, 4줄: 800)
            const points = [0, 100, 300, 500, 800];
            this.score += points[linesCleared] * this.level;
            
            // 레벨 업 (10줄마다)
            this.level = Math.floor(this.lines / 10) + 1;
            this.dropInterval = Math.max(100, 1000 - (this.level - 1) * 100);
            
            // 최고 기록 갱신
            if (this.score > this.highScore) {
                this.highScore = this.score;
                localStorage.setItem('tetrisHighScore', this.highScore);
            }
            
            this.updateDisplay();
        }
    }
    
    endGame() {
        this.gameOver = true;
        this.running = false;
        
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        
        // 게임 오버 표시
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#fff';
        this.ctx.font = 'bold 36px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 20);
        
        this.ctx.font = 'bold 20px Arial';
        this.ctx.fillText(`점수: ${this.score}`, this.canvas.width / 2, this.canvas.height / 2 + 20);
    }
    
    draw() {
        this.drawBoard();
        this.drawPiece(this.currentPiece, this.ctx);
        this.drawNextPiece();
        this.updateDisplay();
    }
    
    drawBoard() {
        // 배경
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 그리드
        this.ctx.strokeStyle = '#222';
        this.ctx.lineWidth = 1;
        
        for (let y = 0; y < this.ROWS; y++) {
            for (let x = 0; x < this.COLS; x++) {
                this.ctx.strokeRect(
                    x * this.BLOCK_SIZE,
                    y * this.BLOCK_SIZE,
                    this.BLOCK_SIZE,
                    this.BLOCK_SIZE
                );
                
                if (this.board[y][x]) {
                    this.ctx.fillStyle = this.board[y][x];
                    this.ctx.fillRect(
                        x * this.BLOCK_SIZE + 1,
                        y * this.BLOCK_SIZE + 1,
                        this.BLOCK_SIZE - 2,
                        this.BLOCK_SIZE - 2
                    );
                }
            }
        }
    }
    
    drawPiece(piece, ctx) {
        ctx.fillStyle = piece.color;
        
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    ctx.fillRect(
                        (piece.x + x) * this.BLOCK_SIZE + 1,
                        (piece.y + y) * this.BLOCK_SIZE + 1,
                        this.BLOCK_SIZE - 2,
                        this.BLOCK_SIZE - 2
                    );
                }
            }
        }
    }
    
    drawNextPiece() {
        this.nextCtx.fillStyle = '#111';
        this.nextCtx.fillRect(0, 0, this.nextCanvas.width, this.nextCanvas.height);
        
        if (!this.nextPiece) return;
        
        const shape = this.nextPiece.shape;
        const blockSize = 20;
        const offsetX = (this.nextCanvas.width - shape[0].length * blockSize) / 2;
        const offsetY = (this.nextCanvas.height - shape.length * blockSize) / 2;
        
        this.nextCtx.fillStyle = this.nextPiece.color;
        
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    this.nextCtx.fillRect(
                        offsetX + x * blockSize + 1,
                        offsetY + y * blockSize + 1,
                        blockSize - 2,
                        blockSize - 2
                    );
                }
            }
        }
    }
    
    updateDisplay() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
        document.getElementById('lines').textContent = this.lines;
        document.getElementById('highScore').textContent = this.highScore;
    }
}

// 게임 시작
document.addEventListener('DOMContentLoaded', () => {
    new Tetris();
});
