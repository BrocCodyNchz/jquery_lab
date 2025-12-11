$(function() {
    var board = ['', '', '', '', '', '', '', '', ''];
    var currentPlayer = 'X';
    var gameActive = true;
    var xWins = 0;
    var oWins = 0;
    var ties = 0;

    $('.cell').on('click', function() {
        var index = $(this).index();

        if (board[index] === '' && gameActive) {
            board[index] = currentPlayer;
            $(this).text(currentPlayer);
            $(this).addClass(currentPlayer.toLowerCase());

            if (checkWin()) {
                $('#status').text('Player ' + currentPlayer + ' wins!');
                gameActive = false;
                if (currentPlayer === 'X') {
                    xWins++;
                    $('#x-score').text(xWins);
                } else {
                    oWins++;
                    $('#o-score').text(oWins);
                }
            } else if (checkTie()) {
                $('#status').text("It's a tie!");
                gameActive = false;
                ties++;
                $('#tie-score').text(ties);
            } else {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                $('#status').text("Player " + currentPlayer + "'s turn");
            }
        }
    });

    $('#new-game-button').on('click', function() {
        board = ['', '', '', '', '', '', '', '', ''];
        currentPlayer = 'X';
        gameActive = true;
        $('.cell').text('').removeClass('x o winner');
        $('#status').text("Player X's turn");
        xWins = 0;
        oWins = 0;
        ties = 0;
        $('#x-score').text(xWins);
        $('#o-score').text(oWins);
        $('#tie-score').text(ties);
    });

        $('#reset-game-button').on('click', function() {
        board = ['', '', '', '', '', '', '', '', ''];
        currentPlayer = 'X';
        gameActive = true;
        $('.cell').text('').removeClass('x o winner');
        $('#status').text("Player X's turn");
    });

    function checkWin() {
        var wins = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (var i = 0; i < wins.length; i++) {
            var a = wins[i][0];
            var b = wins[i][1];
            var c = wins[i][2];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                $('.cell').eq(a).addClass('winner');
                $('.cell').eq(b).addClass('winner');
                $('.cell').eq(c).addClass('winner');
                return true;
            }
        }
        return false;
    }

    function checkTie() {
        for (var i = 0; i < board.length; i++) {
            if (board[i] === '') {
                return false;
            }
        }
        return true;
    }
});
