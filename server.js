const http=require('http');
const https=require('https');
const url=require('url');
const API_KEY='c70c4bb02fb84fff914966872d6312cd';
const server=http.createServer((req,res)=>{
    let parsedurl=new URL(req.url,`http://${req.headers.host}`);
    if(parsedurl.pathname=='/'){
        res.writeHead(200,{
            'Content-Type':'text/html'
        });
        res.end(`
            <!DOCTYPE html>
<html>
<head>
<style>
/* Reset */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

/* Background */
body {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
}

/* App Card */
.container {
    width: 340px;
    background: white;
    padding: 25px;
    border-radius: 25px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.25);
    text-align: center;
}

/* Title */
h1 {
    font-size: 24px;
    margin-bottom: 20px;
    color: #333;
}

/* Subtitle */
p {
    margin-top: 10px;
    font-size: 13px;
    color: #777;
}

/* Dropdown */
select {
    width: 100%;
    padding: 14px;
    border-radius: 12px;
    border: 2px solid #ddd;
    font-size: 15px;
    outline: none;
    margin-bottom: 20px;
    background: #f9f9f9;
    transition: 0.3s;
}

select:focus {
    border-color: #4facfe;
    background: white;
}

/* Button */
button {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 12px;
    background: #4facfe;
    color: white;
    font-size: 16px;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #007bff;
    transform: scale(1.03);
}
</style>
</head>

<body>

<div class="container">
    <h1> News App</h1>

    <form action="/news" method="GET">
        <select name="filed">
            <option value="politics">politics</option>
            <option value="world">world</option>
            <option value="business">Business</option>
            <option value="sports">Sports</option>
        </select>

        <button type="submit">Get News</button>
    </form>

    <p>Select a category to read latest news</p>
</div>

</body>
</html>`);
    }
    if(parsedurl.pathname=='/news'){
        let field=parsedurl.searchParams.get("filed");
         const options = {
    hostname: "newsapi.org",
    path: `/v2/everything?q=${field}&apiKey=${API_KEY}`,
    method: "GET",
    headers: {
        "User-Agent": "Mozilla/5.0"
    }
};
        const apireq=https.request(options,(apires)=>{
            let data='';
            apires.on("data",(chunks)=>{
                data+=chunks;
            })
            apires.on('end',()=>{
                let result=JSON.parse(data);
                if (result.status === "error") {
    res.end("API Error: " + result.message);
    return;
}

if (!result.articles || result.articles.length === 0) {
    res.end("No News Found");
    return;
}
                let articles = result.articles;

let html = "";

for (let i = 0; i < articles.length; i++) {
    let body = articles[i];

    html += `
    <div class="card">
        <h2>${body.title}</h2>
        <img src="${body.urlToImage || 'https://via.placeholder.com/400'}" />
        <p>${body.description || "No description available"}</p>
    </div>
    `;
}
                res.writeHead(200, {
    'Content-Type': 'text/html'
});

res.end(`
<!DOCTYPE html>
<html>
<head>
<style>
body {
    font-family: Arial;
    background: #f2f2f2;
    padding: 20px;
}

.card {
    background: white;
    padding: 20px;
    margin: 20px auto;
    width: 400px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    text-align: center;
}

img {
    width: 100%;
    border-radius: 10px;
}

h2 {
    font-size: 18px;
}

a {
    display: inline-block;
    margin-top: 10px;
    color: blue;
    text-decoration: none;
}
</style>
</head>

<body>
${html}
</body>
</html>
`);

            });
        });
         apireq.on('error', (err) => {
            console.log(err.message);
            res.end("API error");
        });

        apireq.end();

    }
});
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log("Server started");
});
