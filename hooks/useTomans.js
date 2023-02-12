import React, {
    useEffect,
    useState
} from 'react'


// with this hook you can pass the rial value and get tomans with dynamic , separator in each 3 section
// amount : passed price to hook recognize as amount
// toUnit : calculated amount to desired unit like toman or more in future
// separator : if you like show the comma or dot each 3 index to user 
// if you don't enter the separator or send it null 
// the output return with no population with separators

const useTomans = () => {


    function commafy( num ) {
    var str = (num/10).toString().split('.');
    if (str[0].length >= 5) {
        str[0] = str[0].replace(/(\d)(?=(\d{3})+$)/g, '$1,');
    }
    if (str[1] && str[1].length >= 5) {
        str[1] = str[1].replace(/(\d{3})/g, '$1 ');
    }
    return str.join('.');
}


    return [commafy]
}

export default useTomans