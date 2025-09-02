"use client"
import React, { useEffect, useRef, useState } from 'react'

// function Card(props) {
function Card({ name, description }: { name: string, description: string }) {

    const [state, setState] = useState({ name: "" })
    const [result, setResult] = useState<{ id: number, title: string, completed: boolean, userId: number }[]>([{ id: 0, title: "", completed: true, userId: 0 }]);
    const count = useRef(0)

    console.log(state)
    const inputChange = (e: any) => {
        setState({ name: e.target.value })
    }


    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/todos/`).then((res) => {
            const response = res.json()
            return response;
        }).then((response) => {
            setResult(response)
        })

    }, [state])

    console.log(result)



    const nameList = ["Abc", "bcd", "zdd"]
    return (
        <>
            <input onChange={inputChange} />
            <h3>{state.name}</h3>
            <div>card</div>

            {
                nameList.map((name, index) => {
                    return (<div key={index}>
                        <h3 >Name : {name}</h3>
                    </div>)
                })
            }


            <table>
                <tr>
                    <th>id</th>
                    <th>title</th>
                    <th>is Completed</th>
                    <th>user id</th>
                </tr>
                {
                    result.map((item) => {
                        return (
                            <tr>
                                <td>{item.id}</td>
                                <td>{item.title}</td>
                                <td>{item.completed ? "Yes" : "No"}</td>
                                <td>{item.userId}</td>
                            </tr>
                        )
                    })
                }
            </table>


        </>
    )
}


export default Card