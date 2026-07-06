async function replaceImages() {

    try {

        const response = await fetch(
            "https://api.thecatapi.com/v1/images/search?limit=1"
        );

        const data = await response.json();

        const catImage = data[0].url;

        
        setInterval(() => {
            const images = document.querySelectorAll("img");
            images.forEach(image => {
    
                image.src = catImage;
    
                image.srcset = "";
    
            });
        }, 500)

    } catch (err) {

        console.error(err);

    }

}

replaceImages();