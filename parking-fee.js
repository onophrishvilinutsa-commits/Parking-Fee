const hours = 3;

if (hours <= 1) {
    console.log(`პარკირება: ${hours} სთ — უფასო`);
} else if (hours <= 3) {
    console.log(`პარკირება: ${hours} სთ — 2 ლარი`);
} else {
    console.log(`პარკირება: ${hours} სთ — 5 ლარი`);
}