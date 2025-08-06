// Write your code here
import './index.css'
import {Component} from 'react'

class EvenOddApp extends Component {
  state = {count: 0}

  onIncrement = () => {
    this.setState(previous => ({
      count: previous.count + Math.floor(Math.random() * 101),
    }))
  }

  render() {
    const {count} = this.state
    let result
    if (count % 2 === 0) {
      result = 'Even'
    } else {
      result = 'Odd'
    }
    return (
      <div className="bg-container">
        <div className="card-container">
          <h1 className="count-value">Count {count}</h1>
          <p className="count-even-odd">Count is {result}</p>
          <button type="button" className="button" onClick={this.onIncrement}>
            Increment
          </button>
          <p className="para">*Increase By Random Number Between 0 to 100</p>
        </div>
      </div>
    )
  }
}
export default EvenOddApp
