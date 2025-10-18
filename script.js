let current_color = 'rgb(255, 0, 0)';
const  DEFAULT_COLOR = 'rgb(120, 119, 119)';
let IS_CLICKED = false
let FILL_MODE = false
let COLORS = ['rgb(120, 119, 119)', 'rgb(255, 0, 0)', 'rgb(0, 0, 255)', 'rgb(0, 255, 0)']

// console.log(document.cookie)
// document.cookie = `image-result=0;max-age=0`

setInterval(() =>{
    let temp_cells = document.querySelectorAll('.cell')
    let result = ''
    for( let i=0; i<temp_cells.length; i++){
        let cellCode = '0,'
        let color = temp_cells[i].style.background
        for (let j=0; j<COLORS.length; j++){
            // console.log(color +  COLORS[j])
            if (color === COLORS[j]){
                cellCode += j.toString() + ','
                break
            }
        }
        result += cellCode
    }
    // console.log(result)
    document.cookie = `image-result=${result.slice(0, -1)};max-age=120`
}, 5000)

function get_cookie_image_result(){
    let cookie = document.cookie.split('; ')
    // console.log(cookie)
    for(let elem of cookie){
        let key = elem.split('=')[0]
        let value = elem.split('=')[1]
        if(key === 'image-result'){
            return value.split(',')
        }
    }
    return Array(450).fill('0')
}


let past_image = get_cookie_image_result()
// console.log(past_image)

let field = document.querySelector('.field')
for(let i = 0; i < past_image.length; i++){
    let cell = document.createElement('div')
    cell.classList.add('cell')
    cell.setAttribute('id', `${i}`)
    cell.style.backgroundColor = COLORS[past_image[i]]
    field.appendChild(cell)
}


document.addEventListener('mousedown', function(){
    IS_CLICKED = true
})


document.addEventListener('mouseup', function(){
    IS_CLICKED = false
})


let cells = document.querySelectorAll('.cell')


cells.forEach(function(cell) {
    cell.addEventListener('mouseover', () => {
        if (IS_CLICKED){
            anime({
                targets: cell,
                background: current_color,
                easing: 'linear',
                duration: 200,
            })
            // cell.style.background = current_color
        }
    })


    cell.addEventListener('mousedown', () => {


        if (FILL_MODE){
            let cell_id = cell.getAttribute('id')
            anime({
                targets: '.cell',
                background: current_color,
                duration: 200,
                delay: anime.stagger(50, {grid: [30, 15], from: cell_id})
            })
            // for(let i = 0; i < cells.length; i++){
            //     cells[i].style.background = current_color
            // }
            FILL_MODE = !FILL_MODE
        } else {
            cell.style.background = current_color
        }
    })
})


let color_cells = document.querySelectorAll('.color-cell')
color_cells.forEach((cell => {
    cell.addEventListener('click', () =>{
        document.querySelector('.selected').classList.remove('selected')
        cell.classList.add('selected')
        current_color = getComputedStyle(cell).background
    })
}))


let tool_cells = document.querySelectorAll('.tool-cell')
tool_cells.forEach((cell => {
    cell.addEventListener('click', () =>{
        document.querySelector('.selected').classList.remove('selected')
        cell.classList.add('selected')
    })
}))


document.querySelector('.eraser').addEventListener('click', () => {
    current_color = DEFAULT_COLOR
})


document.querySelector('.fill').addEventListener('click', () => {
    FILL_MODE = true
})


document.querySelector('.save').addEventListener('click', ()=> {
    domtoimage.toJpeg(field, { quality: 0.95 })
    .then(function (dataUrl) {
        var link = document.createElement('a');
        link.download = 'my-image-name.jpeg';
        link.href = dataUrl;
        link.click();
    });
})
