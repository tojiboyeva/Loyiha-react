import React, { Component } from 'react'
import Navbar from "./Components/Navbar"
import Header from "./Components/Header"
export default class app extends Component {
  render() {
    return (
      <div>
      <Navbar/>
      <Header/>
      </div>
    )
  }
}
