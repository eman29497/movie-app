import {NextResponse} from 'next/server';
let movieList = [];
export async function GET(){
    return NextResponse.json(movieList);
}
export async function POST(request){
    const data = await request.json(movieList);
    movieList.push(data);
    console.log('error');
    return NextResponse.json(movieList);
}