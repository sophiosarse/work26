// let user = {
//     name: "John",
//     age: 30,
//
//     toString() {
//         return `{name: "${this.name}", age: ${this.age}}`;
//     }
// };
//
// console.log(user);

// let student = {
//     name: 'John',
//     age: 30,
//     isAdmin: false,
//     courses: ['html', 'css', 'js'],
//     spouse: null
// };
//
// let json = JSON.stringify(student);
//
// console.log(typeof json);
//
// console.log(json);

// let user = {
//     sayHi() {
//         console.log("Hello");
//     },
//     [Symbol("id")]: 123,
//     something: undefined
// };
//
// console.log( JSON.stringify(user) );

// let meetup = {
//     title: "Conference",
//     room: {
//         number: 23,
//         participants: ["john", "ann"]
//     }
// };
//
// console.log( JSON.stringify(meetup) );


// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     participants: ["john", "ann"]
// };
//
// meetup.place = room;
// room.occupiedBy = meetup;
//
// JSON.stringify(meetup);

// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     participants: [{name: "John"}, {name: "Alice"}],
//     place: room
// };
//
// room.occupiedBy = meetup;
//
// console.log( JSON.stringify(meetup, ['title', 'participants']) );

// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     participants: [{name: "John"}, {name: "Alice"}],
//     place: room
// };
//
// room.occupiedBy = meetup;
//
// console.log( JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number']) );

// let room = {
//     number: 23
// };

// let meetup = {
//     title: "Conference",
//     participants: [{name: "John"}, {name: "Alice"}],
//     place: room
// };
//
// room.occupiedBy = meetup;
//
// console.log( JSON.stringify(meetup, function replacer(key, value) {
//     console(`${key}: ${value}`);
//     return (key == 'occupiedBy') ? undefined : value;
// }));

// let user = {
//     name: "John",
//     age: 25,
//     roles: {
//         isAdmin: false,
//         isEditor: true
//     }
// };
//
// console.log(JSON.stringify(user, null, 2));

// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     date: new Date(Date.UTC(2017, 0, 1)),
//     room
// };
// console.log( JSON.stringify(meetup) );

// let room = {
//     number: 23,
//     toJSON() {
//         return this.number;
//     }
// };
//
// let meetup = {
//     title: "Conference",
//     room
// };
//
// console.log( JSON.stringify(room) );
//
// console.log( JSON.stringify(meetup) );

// let numbers = "[0, 1, 2, 3]";
//
// numbers = JSON.parse(numbers);
//
// console.log( numbers[1] );

// let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';
//
// let meetup = JSON.parse(str, function(key, value) {
//     if (key == 'date') return new Date(value);
//     return value;
// });
//
// console.log( meetup.date.getDate() );

// let schedule = `{
//   "meetups": [
//     {"title":"Conference","date":"2017-11-30T12:00:00.000Z"},
//     {"title":"Birthday","date":"2017-04-18T12:00:00.000Z"}
//   ]
// }`;
//
// schedule = JSON.parse(schedule, function(key, value) {
//     if (key == 'date') return new Date(value);
//     return value;
// });
//
// console.log( schedule.meetups[1].date.getDate() );

// Challenge 1
// let str = '{"id": 1, "product": "Laptop", "price": 1200}';
//
// let obj = JSON.parse(str);
// obj.discount = 20;
//
// const a = JSON.stringify(obj);
// console.log(a);

// Challenge 2:
// const userProfile ={
//     name:"John",
//     lastName: "Smith",
//     id: 123
// }
//
// let str = JSON.stringify(userProfile);
//
// console.log(str.name);

// დავალება 2:
// const user = {
//     id: 1,
//     username: 'John',
//     email: 'jhone@gmail.com'
// }
//
// let str = JSON.stringify(user, ['email', 'username']);
//
// console.log(str);

// 1. "პერსონალური ბიბლიოთეკა"
// const myLibrary = {
//     owner : 'sophio',
//     books: [{title: "abc", author: "Jhon Smith", isRead: false},
//         {title: "def", author: "J Smith", isRead: true},
//         {title: "ghi", author: "Jhon S", isRead: false},],
//     address: {
//         city : 'tbilisi',
//         street: 'Zim',
//     }
// }
//
// let str = JSON.stringify(myLibrary);
// console.log(str.length);

//დავალება 1:
//weather
// {
//     "location": {
//     "name": "London",
//         "region": "City of London, Greater London",
//         "country": "United Kingdom",
//         "lat": 51.52,
//         "lon": -0.11,
//         "tz_id": "Europe/London",
//         "localtime_epoch": 1613896955,
//         "localtime": "2021-02-21 8:42"
// },
//     "current": {
//     "last_updated_epoch": 1613896210,
//         "last_updated": "2021-02-21 08:30",
//         "temp_c": 11,
//         "temp_f": 51.8,
//         "is_day": 1,
//         "condition": {
//         "text": "Partly cloudy",
//             "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png",
//             "code": 1003
//     },
//     "wind_mph": 3.8,
//         "wind_kph": 6.1,
//         "wind_degree": 220,
//         "wind_dir": "SW",
//         "pressure_mb": 1009,
//         "pressure_in": 30.3,
//         "precip_mm": 0.1,
//         "precip_in": 0,
//         "humidity": 82,
//         "cloud": 75,
//         "feelslike_c": 9.5,
//         "feelslike_f": 49.2,
//         "vis_km": 10,
//         "vis_miles": 6,
//         "uv": 1,
//         "gust_mph": 10.5,
//         "gust_kph": 16.9,
//         "air_quality": {
//         "co": 230.3,
//             "no2": 13.5,
//             "o3": 54.3,
//             "so2": 7.9,
//             "pm2_5": 8.6,
//             "pm10": 11.3,
//             "us-epa-index": 1,
//             "gb-defra-index": 1
//     }
// }
// }

//Pokemon
// {
//     "id"
// :
//     25,
//         "name"
// :
//     "pikachu",
//         "base_experience"
// :
//     112,
//         "height"
// :
//     4,
//         "weight"
// :
//     60,
//         "abilities"
// :
//     [
//         {
//             "ability": {
//                 "name": "static",
//                 "url": "https://pokeapi.co/api/v2/ability/9/"
//             }
//         }
//     ],
//         "types"
// :
//     [
//         {
//             "type": {
//                 "name": "electric",
//                 "url": "https://pokeapi.co/api/v2/type/13/"
//             }
//         }
//     ],
//         "stats":
//         {
//             "base_stat": 35,
//             "stat": {
//                 "name": "speed"
//             }
//         }
//     }
// }


//movies
// {
//     "Title": "Inception",
//     "Year": "2010",
//     "Rated": "PG-13",
//     "Released": "16 Jul 2010",
//     "Runtime": "148 min",
//     "Genre": "Action, Adventure, Sci-Fi",
//     "Director": "Christopher Nolan",
//     "Writer": "Christopher Nolan",
//     "Actors": "Leonardo DiCaprio, Joseph Gordon-Levitt",
//     "Plot": "A thief who steals corporate secrets...",
//     "Language": "English",
//     "Country": "USA",
//     "Awards": "Won 4 Oscars",
//     "Poster": "https://...",
//     "Ratings": [
//     {
//         "Source": "Internet Movie Database",
//         "Value": "8.8/10"
//     },
//     {
//         "Source": "Rotten Tomatoes",
//         "Value": "87%"
//     }
// ],
//     "Metascore": "74",
//     "imdbRating": "8.8",
//     "imdbVotes": "2,000,000",
//     "imdbID": "tt1375666",
//     "Type": "movie",
//     "DVD": "07 Dec 2010",
//     "BoxOffice": "$292,576,195",
//     "Production": "Warner Bros. Pictures",
//     "Website": "N/A",
//     "Response": "True"
// }

//2. "მონაცემთა აღდგენა"
// const jstr = '{"status": "success", "data": {"count": 2, "users": [{"id": 1, "name": "დათო"}, {"id": 2, "name": "ლუკა"}]}}';
//
// const obj = JSON.parse(jstr);
// console.log(obj.data.users);
// obj.id = 3;
// obj.name = "Sophio";
//
// const jstr2 = JSON.stringify(obj);

//3. "კრიტიკული შეცდომა"
// const js = '{"name": ნიკა}';
// const obj = JSON.parse(js);

