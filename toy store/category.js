
let dataArr = [
  {
    "id": 1,
    "name": "Teddy Bears",
    "category": "Soft Toys",
    "detail": "Teddy bears are soft, cuddly companions that bring comfort, warmth, and joy to children of all ages. Perfect for playtime, bedtime, and gifting special moments.",
    "long_description": "Our premium Teddy Bears are crafted from ultra-soft, hypoallergenic plush material, ensuring maximum comfort and safety for your child. Available in multiple sizes, each bear features reinforced stitching for lasting durability and is generously stuffed with resilient cotton filling. This teddy is more than just a toy; it’s a loyal companion that aids emotional development and provides comfort during sleep. It makes the perfect timeless gift for birthdays, anniversaries, or any special occasion, ready for countless cuddles and adventures. Recommended for all ages.",
    "price": 899.00,
    "image": "product/teddy bears.jpg",
    "is_new": false
  },
  {
    "id": 2,
    "name": "Stuffed Dolls",
    "category": "Soft Toys",
    "detail": "Soft stuffed dolls feature gentle textures and adorable details that kids love. They help create emotional comfort, encourage imaginative play, and make a sweet gift.",
    "long_description": "These charming Stuffed Dolls are designed with gentle textures and expressive, embroidered faces, making them immediately appealing to young children. They are excellent for fostering empathy, social skills, and creative role-playing as they become the child's 'best friend.' Made from durable, washable fabric, they are safe, non-toxic, and built to withstand years of loving play. Ideal for ages 18 months and up, encouraging nurturing behavior.",
    "price": 750.00,
    "image": "product/stuffed dolls.jpg",
    "is_new": true
  },
  {
    "id": 3,
    "name": "Hello! Kitty",
    "category": "Merchandise/Soft Toys",
    "detail": "The iconic, adorable white cat with a red bow loved by children worldwide. Hello Kitty brings fun, friendship, and endless cuteness to toys and collectibles. Perfect for fans of all ages!",
    "long_description": "Celebrate cuteness with our official Hello Kitty Merchandise. This collection includes various items like plush toys, stationery, and small collectibles featuring the iconic character. Known globally for promoting friendship and kindness, these items are highly collectible and perfect for fans young and old. The plush figure is made with premium, detailed material, capturing the timeless charm of the Sanrio character. It’s a delightful addition to any collection or a cherished first toy. Suitable for ages 3 and up.",
    "price": 1199.00,
    "image": "product/hellokitty merchandise.jpg",
    "is_new": false
  },
  {
    "id": 4,
    "name": "P O R S C H E - Toy Cars",
    "category": "Vehicle Toys",
    "detail": "Mini vehicles for endless fun! Includes die‑cast cars, racing cars, RC cars, and construction vehicles. Get fun of you Adventure.",
    "long_description": "Our Porsche-inspired Toy Car collection features high-quality die-cast models that appeal to both children and adult collectors. These mini vehicles boast realistic detailing, smooth rolling wheels, and robust construction. Playing with these cars encourages imaginative play scenarios, like high-speed racing and epic adventures. They are built to 1:32 scale, offering an excellent balance of detail and playability. Collect all the colors and models for the ultimate racing garage! Recommended for ages 3+.",
    "price": 450.00,
    "image": "product/toy car.jpg",
    "is_new": false
  },
  {
    "id": 5,
    "name": "Remote Control Cars",
    "category": "Vehicle Toys",
    "detail": "Fast, fun, and easy to drive! Perfect for kids who love racing and outdoor adventures. Controls in hand, excitement on wheels!",
    "long_description": "Take control of the track with our high-performance Remote Control Cars. Featuring an intuitive, easy-to-use controller and responsive steering, these cars are perfect for beginners while still offering exciting speed for outdoor play. The durable chassis is built to handle bumps and minor crashes, and the powerful motor ensures long-lasting fun on various surfaces. It uses 2.4 GHz frequency for interference-free multi-car racing. Requires 4 AA batteries (not included). Excellent for developing hand-eye coordination and spatial awareness in kids aged 6+.",
    "price": 1499.00,
    "image": "product/remote car.jpg",
    "is_new": true
  },
  {
    "id": 6,
    "name": "Trains & Railway Sets",
    "category": "Vehicle Toys",
    "detail": "Exciting miniature worlds on tracks! Perfect for little engineers, these sets spark creativity, endless hours of fun as kids Build.",
    "long_description": "Our Classic Trains & Railway Sets allow children to build their own miniature world and embark on imaginary journeys. The set includes a battery-operated locomotive, several detailed cars, curved and straight track pieces, and scenic accessories. Building the track layout encourages problem-solving and logical thinking, while running the train promotes imaginative storytelling. The track pieces connect easily, making setup and rearrangement simple for little hands. A fantastic set for encouraging focused play in children aged 4 and up.",
    "price": 1850.00,
    "image": "product/Trains & Railway Sets.jpg",
    "is_new": false
  },
  {
    "id": 7,
    "name": "LEGO Sets",
    "category": "Building & Creative Toys",
    "detail": "Endless creativity in colorful bricks! Build anything you imagine from vehicles to castles and enjoy hours of fun and learning. Perfect for kids and fans of all ages.",
    "long_description": "Dive into limitless creativity with our popular LEGO Sets. Each box contains hundreds of precision-molded plastic bricks designed to connect firmly and easily. LEGO play is renowned for developing fine motor skills, spatial reasoning, patience, and problem-solving abilities. This specific set comes with instructions for multiple models but encourages open-ended building, allowing kids to construct anything they imagine. Compatible with all other original LEGO bricks. An ultimate toy for building lifelong skills and providing hours of engaging entertainment. Recommended for ages 5+.",
    "price": 2999.00,
    "image": "product/lego set.jpg",
    "is_new": true
  },
  {
    "id": 8,
    "name": "Building Block",
    "category": "Building & Creative Toys",
    "detail": "Classic and versatile toys that let kids stack, build, and create anything they imagine. Great for boosting creativity, problem-solving, and fine skills while having endless fun.",
    "long_description": "The timeless Building Block set is essential for early childhood development. Made from durable, non-toxic wood/plastic, these large blocks are perfectly sized for small hands. Stacking, balancing, and creating structures improves hand-eye coordination, balance, and understanding of physics and engineering fundamentals. The set includes various shapes and colors to enhance recognition and sorting skills. Comes in a convenient storage tub for easy cleanup. A foundational toy for learning through play, suitable for toddlers aged 18 months and up.",
    "price": 699.00,
    "image": "product/building block.jpg",
    "is_new": false
  },
  {
    "id": 9,
    "name": "Magnetic Tiles",
    "category": "Building & Creative Toys",
    "detail": "Colorful, magnetic pieces that click together to build 3D shapes and structures. Perfect for sparking creativity, improving problem-solving skills, and hours of hands-on fun!",
    "long_description": "Explore geometry and physics with our innovative Magnetic Tiles set. The colorful, translucent tiles feature strong magnets embedded in their edges, allowing them to instantly connect into complex 2D patterns or impressive 3D structures like houses, towers, and vehicles. This open-ended play tool encourages children to visualize and construct spatial concepts, enhancing creativity, mathematical thinking, and fine motor skills. The tiles are made from durable, food-grade plastic and are safe for children aged 3 and up.",
    "price": 1799.00,
    "image": "product/magnetic tiles.jpg",
    "is_new": true
  },
  {
    "id": 10,
    "name": "Deadpool Action Figure",
    "category": "Action & Adventure",
    "detail": "Bring the hilarious and fearless mercenary to life with this highly detailed action figure. Pose him, play out epic battles and Fun.",
    "long_description": "This premium Deadpool Action Figure is a must-have for Marvel enthusiasts and collectors. Standing 6 inches tall, the figure features over 20 points of articulation, allowing for dynamic posing to recreate iconic comic book scenes. The set includes interchangeable heads, signature katanas, and hand accessories. The highly detailed sculpt and paint application bring the 'Merc with a Mouth' to life. Made from high-quality PVC, this figure is suitable for display or rough play. Recommended for fans aged 14+ due to collectible nature.",
    "price": 1650.00,
    "image": "product/deadpool.jpg",
    "is_new": false
  },
  {
    "id": 11,
    "name": "Iron-Man Action Figure",
    "category": "Action & Adventure",
    "detail": "Suit up with the legendary Marvel superhero in this highly detailed Iron-Man action figure. Strike heroic poses, recreate epic battles.",
    "long_description": "Unleash the power of the Armored Avenger with this intricately detailed Iron-Man Action Figure. Featuring light-up chest and hand repulsors (battery operated), this 10-inch figure is a powerful addition to any collection. The figure has multiple points of articulation and comes with optional blast effect accessories. It encourages role-play, allowing children to imagine themselves as the brilliant engineer and superhero. Made with attention to movie-accurate details. Perfect for inspiring imaginative play in kids aged 4 and up.",
    "price": 1899.00,
    "image": "product/iron.jpg",
    "is_new": false
  },
  {
    "id": 12,
    "name": "Goku Action Figure",
    "category": "Action & Adventure",
    "detail": "Bring the legendary Dragon Ball hero to life with dynamic poses and epic battle fun. A must-have collectible for fans of all ages. ⚡🐉",
    "long_description": "Channel your inner Super Saiyan with this dynamic Goku Action Figure from the Dragon Ball Z series. This figure features incredible articulation and comes with multiple interchangeable faces and hands to capture different attack poses (Kamehameha blast!). The figure stands 7 inches tall and is ideal for fans who want to recreate their favorite battle scenes or display their hero. Its high-quality construction ensures it can withstand rigorous play. A perfect gift for anime fans and collectors aged 8 and up.",
    "price": 1599.00,
    "image": "pics/(2) Instagram.jpg",
    "is_new": true
  },
  {
    "id": 13,
    "name": "Barbie",
    "category": "Dolls & Play Sets",
    "detail": "Barbie is a popular fashion doll that inspires creativity and imagination. It encourages children to explore different careers and dream big.",
    "long_description": "Barbie is the original fashion icon, inspiring generations of children to be anything they want to be. This doll features articulated joints, high-quality hair, and comes dressed in a stylish, removable outfit. Playing with Barbie encourages creative storytelling, role-playing, and the exploration of different careers and social scenarios. This classic toy helps foster imagination and self-expression. Collect all the different careers and outfits! Recommended for ages 3 and up.",
    "price": 999.00,
    "image": "pics/barbie.jpg",
    "is_new": false
  },
  {
    "id": 14,
    "name": "Dolls House",
    "category": "Dolls & Play Sets",
    "detail": "A charming mini home that sparks imagination and creative role-play. Kids can design rooms, create stories, and enjoy endless pretend-play fun.",
    "long_description": "Our beautifully crafted Dolls House is a multi-story miniature home that serves as the perfect setting for imaginative play. The sturdy wooden or durable plastic construction features detailed wall art, windows, and multiple rooms. Playing with a dollhouse encourages creative role-play, allowing children to develop social skills, narrate stories, and practice organizing their miniature world. Assembly is simple, and the set is designed to accommodate standard-sized dolls (sold separately). A wonderful toy for hours of engaging, independent play for children aged 3+.",
    "price": 3200.00,
    "image": "product/dolls house.jpg",
    "is_new": false
  },
  {
    "id": 15,
    "name": "Kitchen Set",
    "category": "Dolls & Play Sets",
    "detail": "Fun and interactive play kitchens that inspire creativity and role-play. Kids can cook, serve, and enjoy endless pretend-play adventures.",
    "long_description": "The ultimate Play Kitchen Set brings cooking to life! Featuring realistic lights, sounds, and interactive components like turning knobs and a faucet, this set provides a truly immersive role-play experience. It includes various miniature utensils, pots, and food accessories. Playing with a kitchen set enhances fine motor skills, social interaction (when playing with friends), and encourages healthy eating habits through pretend cooking. Made from non-toxic, durable plastic. The perfect centrepiece for your little chef's playroom, suitable for ages 3 and up.",
    "price": 2499.00,
    "image": "product/kitchen, Elena Berezina.jpg",
    "is_new": true
  },
  {
    "id": 16,
    "name": "Jigsaw Puzzle",
    "category": "Educational Toys",
    "detail": "Piece together colorful images while improving focus and problem-solving skills. A fun and relaxing activity for kids and adults alike.",
    "long_description": "Our high-quality Jigsaw Puzzle sets come in various piece counts suitable for different age groups. The pieces are made from thick, recycled cardboard with a non-glare finish and interlock perfectly. Puzzles are a fantastic tool for developing cognitive skills, including hand-eye coordination, fine motor skills, and logical reasoning. Completing a puzzle provides a great sense of accomplishment and is a relaxing, screen-free activity. Choose from themes like animals, maps, and space exploration. A rewarding educational toy for ages 4 and up.",
    "price": 350.00,
    "image": "product/puzzle.jpg",
    "is_new": false
  },
  {
    "id": 17,
    "name": "Robot Toy",
    "category": "Educational Toys",
    "detail": "Smart and interactive toys that introduce kid's science, coding, and engineering. Encourage problem solving, creativity, and hands on learning.",
    "long_description": "The Interactive Robot Toy is an excellent entry point into the world of STEM (Science, Technology, Engineering, and Math). This robot can be programmed using simple drag-and-drop visual coding, teaching basic programming logic, sequencing, and problem-solving. It features sensors, lights, and sounds to make learning engaging and fun. Building and commanding the robot enhances spatial reasoning and hands-on technical skills. It's a cutting-edge educational tool for future engineers and coders, recommended for ages 8+.",
    "price": 3499.00,
    "image": "product/Robot toy.jpg",
    "is_new": true
  },
  {
    "id": 18,
    "name": "Maths & Alphabets Toys",
    "category": "Educational Toys",
    "detail": "Fun learning toys that help kids recognize numbers and letters easily. Build early skills through play, boosting confidence and curiosity.",
    "long_description": "Make early learning exciting with our Maths & Alphabets Toys. This set includes colorful magnetic letters and numbers, flashcards, or interactive boards (depending on the variant). These tools are designed to teach fundamental skills like letter recognition, phonics, counting, and simple arithmetic through tactile, engaging play. They help build a strong educational foundation, boost confidence, and foster a lifelong love for learning. Ideal for preschoolers and early school-age children (Ages 3-6).",
    "price": 599.00,
    "image": "product/maths & alphabets.jpg",
    "is_new": false
  },
  {
    "id": 19,
    "name": "Heavy Duty: Water Gun",
    "category": "Outdoors & Sports",
    "detail": "Powerful water blasts for action-packed outdoor fun. Durable design built for long-lasting summer play and excitement. 💦🔫",
    "long_description": "Prepare for epic water battles with our Heavy Duty Water Gun. Featuring a large capacity tank and a powerful pump-action mechanism, this gun delivers long-range, consistent streams of water. Its robust, leak-proof design is built from high-impact plastic to withstand energetic outdoor play all summer long. Perfect for pools, beaches, or backyard fun, promoting active play and teamwork. Keep cool and dominate the water fight! Recommended for ages 6 and up.",
    "price": 499.00,
    "image": "product/water gun.jpg",
    "is_new": false
  },
  {
    "id": 20,
    "name": "Electric Car (Ride-On)",
    "category": "Outdoors & Sports",
    "detail": "A fun ride-on car that gives kids a real driving experience. Smooth controls, safe design, and endless outdoor adventure. 🚗⚡",
    "long_description": "Give your child the thrill of driving with our Electric Ride-On Car. This fully functional miniature vehicle features smooth controls, forward and reverse gears, and an engaging dashboard. Safety is paramount: it includes a seat belt and can be controlled remotely by an adult via a parent remote control unit. The car has a durable battery providing hours of playtime and is constructed with non-toxic plastic. It encourages outdoor activity and develops basic motor skills and spatial awareness. Suitable for children aged 3-6 years (Max weight capacity applies).",
    "price": 9999.00,
    "image": "product/electric car.jpg",
    "is_new": true
  },
  {
    "id": 21,
    "name": "Balls & Sports Set",
    "category": "Outdoors & Sports",
    "detail": "Active play made fun! Includes balls and equipment to enjoy sports, improve coordination, and stay energized. ⚽🏀🏐",
    "long_description": "Encourage physical fitness and team play with our versatile Balls & Sports Set. This comprehensive kit includes various sized balls (e.g., football, basketball, playground ball) and related equipment like cones or a mini goal. Active play helps improve gross motor skills, coordination, balance, and introduces the concepts of teamwork and sportsmanship. Made from durable, child-safe materials, this set is perfect for backyard, park, or indoor play. A great way to keep kids energized and healthy! Recommended for ages 3 and up.",
    "price": 1150.00,
    "image": "product/balls and set.jpg",
    "is_new": false
  },
  {
    "id": 22,
    "name": "Drawing Kits",
    "category": "Arts & Creativity",
    "detail": "Unleash creativity with colors, pencils, and tools for endless artistic fun. Perfect for budding artists to explore, imagine, and create masterpieces. 🎨✏️",
    "long_description": "Our Deluxe Drawing Kit provides everything a budding artist needs to express their creativity. The kit typically includes high-quality color pencils, crayons, markers, sketch pads, and stencils, all organized neatly in a portable carrying case. Drawing and coloring are excellent activities for enhancing fine motor skills, hand-eye coordination, and stimulating imagination. The materials are non-toxic and child-safe. Give your child the tools to explore their artistic potential and create their first masterpieces. Ideal for ages 4 and up.",
    "price": 850.00,
    "image": "product/drawing.jpg",
    "is_new": false
  },
  {
    "id": 23,
    "name": "Clay & Creativity",
    "category": "Arts & Creativity",
    "detail": "Mold, shape, and craft endless imaginative creations. Boost fine motor skills, problem-solving, and artistic expression. Hours of hands-on fun for budding young artists. 🎨✨",
    "long_description": "The Clay & Creativity set features soft, non-toxic, and brightly colored modeling clay that is easy for small hands to mold and shape. This hands-on activity is highly therapeutic and fantastic for developing fine motor skills, strength in the hands, and spatial awareness. The kit includes various tools and molds to help children sculpt unique figures and scenes. Unlike traditional clay, this material does not dry out easily, allowing for repeated use and endless imaginative possibilities. Perfect for engaging sensory and creative play for ages 3 and up.",
    "price": 499.00,
    "image": "product/clay & creativity.jpg",
    "is_new": false
  },
  {
    "id": 24,
    "name": "Paint & Brush Kit",
    "category": "Arts & Creativity",
    "detail": "Bring your imagination to life with vibrant colors. Perfect for art projects, creative expression, and fun. Hours of colorful, hands-on creativity for kids of all ages. 🎨",
    "long_description": "Ignite a passion for painting with our comprehensive Paint & Brush Kit. This set features a palette of rich, washable tempera paints, ensuring easy cleanup, along with a variety of brush sizes for different strokes and detailing. Painting is a wonderful sensory experience that helps children express emotions, improve concentration, and understand color theory. The set also includes a small canvas or paper pad. Safe and engaging for introducing children to the world of visual arts. Recommended for aspiring artists aged 5 and up.",
    "price": 650.00,
    "image": "product/paint.jpg",
    "is_new": false
  },
]




let categories = ['All', ...new Set(dataArr.map(item => item.category))];

let categoryBtnsContainer = document.getElementById('category-buttons');

categories.forEach(category => {
    let button = document.createElement('button');
    button.innerText = category;
    button.classList.add('category-btn'); 
    button.onclick = () => filterByCategory(category);

    categoryBtnsContainer.appendChild(button);
});

let filterByCategory = (category) => {
  let heading = document.getElementById('category-heading');
    if (category === 'All') {
      productsConatin.innerHTML = '';
        heading.innerText = `All Products`;
      fecthingData();
        return;
    }
    let filteredProducts = dataArr.filter(item => item.category === category);
    productsConatin.innerHTML = ''; // Clear existing products
    heading.innerText = `Products - ${category}`;
    filteredProducts.forEach((item, index) => {
        let productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${item.name}</h3>
            </div>
            <i class="fa-solid fa-eye preview" class="btn modal-Btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick="showProductDetails(${dataArr.indexOf(item)})"></i>
        `;
        productsConatin.appendChild(productCard);
    }
    );
}





let showProductDetails = (index) => {
    let modalbody = document.getElementById('body');
    let title = document.getElementById('exampleModalLabel');
    let product = dataArr[index];
    modalbody.innerHTML = `
    <div class="modal-content">
        <div class="modal-header">
            <h1 class="modal-title fs-5" id="exampleModalLabel">${product.name}</h1>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body ">
            <img src="${product.image}" class="modalImg" alt="${product.name}" style="width: 100%; height: auto;">
            <span class="price-tag">Price: Rs ${product.price}</span>
            <p><span style="font-weight: bold;">Description:</span> <br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${product.long_description}</p>
        </div>
    </div>
    `;
    console.log(product.name);
  }
  
  let productsConatin = document.getElementById('products-conatiner');
  
  let fecthingData = () => {

    dataArr.map((item, index) => {
        let productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${item.name}</h3>
            </div>
            
            <i class="fa-solid fa-eye preview" class="btn modal-Btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick="showProductDetails(${index})"></i>
            
        `;
        productsConatin.appendChild(productCard);

    })


}

window.onload = () => {
    fecthingData();
}



