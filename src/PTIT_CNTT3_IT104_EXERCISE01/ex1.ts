enum weekDay {
    MONDAY =1,
    TUESDAY =2,
    WEDNESDAY =3,
    THURSDAY =4,
    FRIDAY =5,
    SATURDAY =6,
    SUNDAY =7
} 

for (let day in weekDay) {
    console.log(weekDay[day as keyof typeof weekDay])
}