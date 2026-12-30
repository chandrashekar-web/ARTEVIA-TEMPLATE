const aboutSection = document.querySelector("section.about")
const aboutMediaHandler = () =>{
    const availableSpace = Math.floor(aboutSection.querySelector(".about .aboutImgWrap").getBoundingClientRect().width);
    const hexAvailSpace = Math.floor(availableSpace / 5);
    const hexReqSpace = hexAvailSpace - 16;
    const hexagons = aboutSection.querySelectorAll(".aboutImgWrap .hexagon");
    hexagons.forEach((hexagon, index)=>{
        // hexagon.style.transform = `translateY(${index * hexReqSpace  + "px"})`;
    })
    console.log(hexagons)
    console.log(hexReqSpace)
}
aboutMediaHandler();