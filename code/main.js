import items from "/data/items.json" with {type: 'json'}

let options = document.getElementById('options')
options.addEventListener('click', handle)
const expressions = items[0].variants.expression
const outfits = items[0].variants.outfit
const specials = items[0].variants.special

// the locations data gets written to
let expressionOptions = document.getElementById('expression')
let outfitOptions = document.getElementById('outfit')
let specialOptions = document.getElementById('special')

let description = document.getElementById('description')
let outfitDescriptionName = document.getElementById('outfit-description-name')
let outfitDescription = document.getElementById('outfit-description')
let expressionDescription = document.getElementById('expression-description')

let commentBubble = document.getElementById('comment-bubble')
let specialDescription = document.getElementById('special-description')

let imageBase = document.getElementById('image-base')
let imageExpression = document.getElementById('image-expression')
let imageOutfit = document.getElementById('image-outfit')

//try to get all buttonstuff in an object
const button = {
    buildRow(optionElement, items, itemName) {
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            let button = document.createElement('button')
            button.innerHTML = item.name
            button.classList.add(`${itemName}-button`)
            if (i === 0 && itemName !== 'special') {
                button.classList.add('active')
            }
            optionElement.appendChild(button)
        }
    },
    loadRadioOption(button, parentElement) {
        //remove the previous active buttons
        for (const child of parentElement.children) {
            child.classList.remove('active')
        }
        //add active to the classlist
        button.classList.add('active')
    },
    loadSpecialOption(button) {
        //if shiny is selected
        if (button.innerHTML === 'shiny') {
            if (button.classList.contains('active')) {
                description.innerText = "This shiny eevia plushy ,handmade by Eevia, was originally designed and made as a gift for Pika. It has a conveniantly placed pocket that can hold something the size of a big can or watterbottle. Eevia sometimes wanders how she would like shiny, like cyan eyes or red/pink, bc the shiny eevee kind of looks albino?"
            } else {
                description.innerText = items[0].description
            }
        } else if (button.innerHTML === 'shiny outfit') {
            if (button.classList.contains('active')) {
                outfitDescriptionName.innerText = 'shiny Fit'
            } else {
                outfitDescriptionName.innerText = 'Fit'
            }
        }
    },
    loadItemDetails(button, items, descriptionElement, imageElement, imageMap) {
        //find the right button
        for (let i = 0; i < items.length; i++) {
            const item = items[i]
            if (button.innerHTML === item.name) {
                console.log(item.description)
                //load the itemcomponent description
                descriptionElement.innerText = item.description
                //load the image
                imageElement.src = `images/${imageMap}/${item.name}.png`
            }
        }
    }
}

//build the buttons from the data
function buildButtonsRow(optionElement, items, itemName) {
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        let button = document.createElement('button')
        button.innerHTML = item.name
        button.classList.add(`${itemName}-button`)
        if (i === 0 && itemName !== 'special') {
            button.classList.add('active')
        }
        optionElement.appendChild(button)
    }
}
button.buildRow(expressionOptions, expressions, 'expression')
button.buildRow(outfitOptions, outfits, 'outfit')
button.buildRow(specialOptions, specials, 'special')

//load the description
description.innerText = items[0].description
console.log(commentBubble)
expressionDescription.innerText = expressions[0].description
outfitDescription.innerText = outfits[0].description


function handle(e) {
    if (e.target.nodeName === 'BUTTON') {
        //delete special text
        commentBubble.classList.remove('visible')
        specialDescription.innerText = ''
        //buttontype
        if (e.target.classList.contains('outfit-button')) {
            button.loadRadioOption(e.target, outfitOptions)
            button.loadItemDetails(e.target, outfits, outfitDescription, imageOutfit, 'outfit')
        } else if (e.target.classList.contains('expression-button')) {
            button.loadRadioOption(e.target, expressionOptions)
            button.loadItemDetails(e.target, expressions, expressionDescription, imageExpression, 'expression')
        } else if (e.target.classList.contains('special-button')) {
            e.target.classList.toggle('active')
            if (e.target.classList.contains('active')) {
                button.loadItemDetails(e.target, specials, specialDescription)
                commentBubble.classList.add('visible')
            }
            button.loadSpecialOption(e.target)
        }
    }
}
function loadRadioOption(button, parentElement) {
    //remove the previous active buttons
    for (const child of parentElement.children) {
        child.classList.remove('active')
    }
    //add active to the classlist
    button.classList.add('active')
}
function loadSpecialOption(button) {
    //if shiny is selected
    if (button.innerHTML === 'shiny') {
        if (button.classList.contains('active')) {
            description.innerText = "This shiny eevia plushy ,handmade by Eevia, was originally designed and made as a gift for Pika. It has a conveniantly placed pocket that can hold something the size of a big can or watterbottle. Eevia sometimes wanders how she would like shiny, like cyan eyes or red/pink, bc the shiny eevee kind of looks albino?"
        } else {
            description.innerText = items[0].description
        }
    } else if (button.innerHTML === 'shiny outfit') {
        if (button.classList.contains('active')) {
            outfitDescriptionName.innerText = 'shiny Fit'
        } else {
            outfitDescriptionName.innerText = 'Fit'
        }
    }
}
function loadItemDetails(button, items, descriptionElement, imageElement, imageMap) {
    //find the right button
    for (let i = 0; i < items.length; i++) {
        const item = items[i]
        if (button.innerHTML === item.name) {
            console.log(item.description)
            //load the itemcomponent description
            descriptionElement.innerText = item.description
            //load the image
            imageElement.src = `images/${imageMap}/${item.name}.png`
        }
    }
}

