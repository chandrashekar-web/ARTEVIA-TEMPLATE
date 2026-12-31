const aboutSection = document.querySelector("section.about")
const aboutMediaHandler = () =>{
    const availableSpace = Math.floor(aboutSection.querySelector(".about .aboutImgWrap").getBoundingClientRect().width);
    const hexAvailSpace = Math.floor(availableSpace / 5);
    const hexAssignSpace = hexAvailSpace;
    const hexagons = aboutSection.querySelectorAll(".aboutImgWrap .hexagon");
    const xAxisMarginIndexArray = [0 , 1, 2, 3, 4, 3, 2, 1, 2];
    const yAxisMarginIndexArray = [2, 1, 0 , 1, 2, 3, 4, 3, 2];
    hexagons.forEach((hexagon, index)=>{
        hexagon.style.width = hexAssignSpace + "px";
        hexagon.style.height = hexAssignSpace + "px";
        hexagon.style.transform = `translate(${Math.floor(hexAssignSpace * xAxisMarginIndexArray[index])  + "px"}, ${Math.floor(hexAssignSpace * yAxisMarginIndexArray[index])  + "px"})`;
    })


    // console.log("availableSpace: ", availableSpace + "px")
    // console.log("hexagonWidth: "+ hexAssignSpace + "px");

    console.log(hexAssignSpace);

    // aboutSection.querySelector(".about .aboutImgWrap").style.width = Math.floor(((hexAssignSpace * 5) / 2)) + 30 + "px";
    aboutSection.querySelector(".about .aboutImgWrap").style.marginLeft = "auto"
}
aboutMediaHandler();