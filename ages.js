let guestAges = [16, 21, 18, 30, 15, 25];
   
    let adults = guestAges.filter( (age) => {
    return age >= 18; 
});

    let minors = guestAges.filter( (age) => {
    return age < 18; 
});

console.log("adults;"+ adults);
console.log("minors;" + minors);
