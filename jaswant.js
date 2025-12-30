// --- PAGE K: HEART ANIMATION (Refactored) ---
(function() {
    const blk_pitn = {
        block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
        block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
        block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
        block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
        block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
        block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
        block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
        block11: [[2, 0], [0, 0], [-1, 0], [1, 0]],
        block12: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
        block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
        block17: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block19: [[0, -1], [0, 0], [-1, 0], [1, 0]],
        block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block22: [[1, 1], [0, 0], [-1, 0], [1, 0]],
        block23: [[0, 2], [0, 0], [0, -1], [0, 1]]
    };
    
    const offset_pitn = { 
        block1: [5, 3], block2: [5, 1], block3: [3, 4], block4: [3, 2],
        block5: [3, -1], block6: [2, 5], block7: [2, 1], block8: [1, -1],
        block9: [1, -3], block10: [1, 2], block11: [0, 3], block12: [0, 0], 
        block13: [-1, -4], block14: [0, -2], block15: [-2, 4], block16: [-2, 2],
        block17: [-2, 0], block18: [-3, -2], block19: [-4, 0], block20: [-3, 5],
        block21: [-5, 3], block22: [-4, 1], block23: [-6, 1]    
    };

    let timer = null;
    let index = 0;
    
    // Variables to be initialized on start
    let block, love, block_left, block_top, blocks;

    function Next() {
        if (++index >= 24) {
            clearInterval(timer);
            Rise();
            return;
        }

        // Safety check
        if(!block || !love) return;

        block.style.visibility = "visible";
        block.style.left = block_left + 40 * offset_pitn["block" + index][0] + "px";
        block.style.top = block_top - 40 * offset_pitn["block" + index][1] + "px";
        
        for (let i = 0; i < block.children.length; i++) {
            block.children[i].style.left = blk_pitn["block" + index][i][0] * -40 + "px";
            block.children[i].style.top = blk_pitn["block" + index][i][1] * -40 + "px";
        }

        const clone_block = block.cloneNode(true);
        love.appendChild(clone_block);

        // Hide original components when done
        if (love.children.length >= 24) {
             if(blocks && blocks[blocks.length - 1] && blocks[blocks.length - 1].children[2]) {
                 blocks[blocks.length - 1].children[2].style.display = "none";
             }
            block.style.display = "none";  
        }
    }

    function Rise() {
        console.log("Starting Rise Animation");
        let timer2 = null, distance = 0;
        const target = 120, speed = 1;

        timer2 = setInterval(() => {
            distance += speed;
            if (distance >= target) {
                clearInterval(timer2);
                console.log("Rise Complete");
            }
            // Logic for rising could go here if modifying DOM, 
            // currently the original just logged it and counted.
        }, 22);
    }

    // Global Exposure
    window.startPageKAnimation = function() {
        console.log("Initializing Page K Animation...");
        
        // Select elements fresh
        blocks = document.getElementsByClassName("blockk");
        love = document.getElementsByClassName("lovee")[0];
        
        if (!blocks || blocks.length === 0 || !love) {
            console.error("Page K elements not found!");
            return;
        }
        
        block = blocks[0];
        
        // Reset state if needed
        clearInterval(timer);
        index = 0;
        love.innerHTML = ''; // Clear previous hearts
        love.appendChild(block); // Ensure original block is back
        
        block.style.display = "block";
        block.style.visibility = "hidden"; // Hide until first move
        
        // Initialize position values
        block.style.top = "50%";
        block.style.left = "50%";
        block.style.margin = "-20px 0 0 -20px";
        
        block_left = parseFloat(window.getComputedStyle(block, null).left.slice(0, -2)); 
        block_top = parseFloat(window.getComputedStyle(block, null).top.slice(0, -2)); 

        // Start animation immediately (small delay for render)
        setTimeout(() => {
            timer = setInterval(Next, 200);
        }, 300);
    };

})();

