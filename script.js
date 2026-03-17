document.addEventListener('DOMContentLoaded', function(){

               const gameArena = document.getElementById('game-arena');
               const arenaSize = 600;
               const cellSize = 20;
               let score = 0;
               let gameStarted = false;
               let food = {x: 360, y: 300};

               let snake = [{x: 260, y : 300}, {x: 240, y: 300},{x: 220, y: 300}];

               let dx = cellSize;
               let dy = 0;
               let intervalId;
               let gameSpeed = 200;


               function moveFood(){
                              let newX, newY;

                              do{
                                             newX = Math.floor(Math.random()* 30) * cellSize;

                                              newY = Math.floor(Math.random()* 30) * cellSize;
                              } while(snake.some(snakeCell => snakeCell.x == newX && snakeCell.y == newY));

                              food = {x: newX, y: newY};
               }




               function updateSnake() {
                              const newHead = { x: snake[0].x + dx, y: snake[0].y + dy};
               
               snake.unshift(newHead); // add new head to the snake


               //check collision with food
               if(newHead.x == food.x && newHead.y == food.y){
                              score += 10;

                              moveFood()

                              if(gameSpeed > 50){
                                             clearInterval(intervalId);
                                             gameSpeed -= 10;
                                             gameLoop();
                              }

               } else {
                              snake.pop(); //remove all
               }
}
               

               

               function changeDirection(e){
                              console.log("key pressed", e);
                              const isGoingDown = dy == cellSize;
                               const isGoingUp = dy == -cellSize;
                              const isGoingRight = dx == cellSize;
                               const isGoingLeft = dx == -cellSize;
                              if(e.key == 'ArrowUp' && !isGoingDown){
                                             dx = 0;
                                             dy = - cellSize;
                              } else if(e.key == 'ArrowDown' && !isGoingUp){
                                             dx = 0;
                                             dy = cellSize;
                              } else if(e.key == 'ArrowLeft' && !isGoingRight) {
                                             dx = -cellSize;
                                             dy =0;
                              } else if(e.key == 'ArrowRight' && !isGoingLeft ){
                                             dx = cellSize;
                                             dy =0;
                              }

               }


               function drawDiv(x, y, className) {
                              const divElement  = document.createElement('div');
                              divElement.classList.add(className);
                              divElement.style.top = `${y}px`;
                              divElement.style.left = `${x}px`;
                              return divElement;
               }


               function drawFoodAndSnake(){
                              gameArena.innerHTML = ''; // clear the game arena 
                              // wipe out everything and redraw with new positions

                              snake.forEach((snakeCell) => {
                                             const snakeElement = drawDiv(snakeCell.x, snakeCell.y, 'snake');
                                             gameArena.appendChild(snakeElement);
                              })

                              const foodElement = drawDiv(food.x, food.y, 'food');
                              gameArena.appendChild(foodElement);
               }

               function isGameOver(){
                              //snake collision checks

                              for(let i =1; i< snake.length; i++){
                                             if(snake[0].x == snake[i].x && snake[0].y == snake[i].y) {
                                                            return true;
                                             }
                              }

                              //will collision checks

                              const hitLeftwall = snake[0].x <0;  // snake[0]-> head
                              const hitRIghtWall = snake[0].x > arenaSize  - cellSize;
                              const hitTopWall = snake[0].y < 0;
                              const hitBottomWall = snake[0].y > arenaSize - cellSize;

                              return hitLeftwall || hitRIghtWall || hitTopWall || hitBottomWall;
               }

               function gameLoop() {
                              intervalId = setInterval(()=>{
                                             if(isGameOver()) {
                                                            clearInterval(intervalId);
                                                            gameStarted = false;
                                                            alert('Game Over' + '\n' + 'Your Score: ' + score);
                                                            return;

                                             }
                                             updateSnake();
                                             drawFoodAndSnake();
                                             drawScoreBoard(); 

                              }, gameSpeed);

               }

               function runGame(){
                              if(!gameStarted) {
                                             gameStarted = true;
                                             
                                             document.addEventListener('keydown',changeDirection);

                                             gameLoop();
                              }
               }

               function drawScoreBoard(){
                              const scoreBoard = document.getElementById('score-board');
                              scoreBoard.textContent = `Score: ${score}`;
               }

               function initiateGame() {
                              const scoreBoard = document.createElement('div');
                              scoreBoard.id = 'score-board';

                              document.body.insertBefore(scoreBoard,gameArena); // insert score board before gmae arena

                              const startButton = document.createElement('button');
                              startButton.textContent = 'Start Game';
                              startButton.classList.add('start-button');

                              startButton.addEventListener('click', function startgame(){
                                             scoreBoard.style.display ='block';
                                             score = 0;
                                             startButton.style.display = 'none'; // hide start Button

                                             runGame();

                              })

                              document.body.appendChild(startButton);


               }

               initiateGame();

});