//caracter fetch


export const getCharacters = async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters')
        const data = await response.json()
        // console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}

//students

export const getStudents = async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters/students')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}


// staff

export const getStaff= async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters/staff')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}

// Gryffindor 

export const getGryffindor= async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters/house/gryffindor')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}


//slytherin
export const getslytherin= async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters/house/slytherin')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}

// Hufflepuff

export const getHufflepuff= async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters/house/hufflepuff')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}



// Ravenclaw
export const getRavenclaw= async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/characters/house/ravenclaw')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}


// Spells

export const getSpells= async ()=>{
    try{
        const response= await fetch('https://hp-api.onrender.com/api/spells')
        const data = await response.json()
        console.log(data)
        return data
    }catch(err){
        console.log(err)
    }
}