import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    coinImage: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
    totalCount: 0,
    headsCount: 0,
    tailsCount: 0,
    isFlipping: false,
    tossName: 'Heads',
  }

  getTossInput = () => {
    this.setState({isFlipping: true})

    setTimeout(() => {
      const toss = Math.floor(Math.random() * 2)

      this.setState(prevState => {
        if (toss === 0) {
          return {
            coinImage: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
            totalCount: prevState.totalCount + 1,
            headsCount: prevState.headsCount + 1,
            isFlipping: false,
            tossName: 'Heads',
          }
        }

        return {
          coinImage: 'https://assets.ccbp.in/frontend/react-js/tails-img.png',
          totalCount: prevState.totalCount + 1,
          tailsCount: prevState.tailsCount + 1,
          isFlipping: false,
          tossName: 'Tails',
        }
      })
    }, 1000)
  }

  render() {
    const {
      coinImage,
      totalCount,
      headsCount,
      tailsCount,
      isFlipping,
      tossName,
    } = this.state
    return (
      <div className="bg-container">
        <div className="card-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="description">Heads (or) Tails</p>
          <img
            src={coinImage}
            alt="toss result"
            className={`coin-img ${isFlipping ? 'flip-animation' : ''}`}
          />
          <h1 className="toss-name">{tossName}</h1>
          <button
            type="button"
            className="toss-btn"
            onClick={this.getTossInput}
          >
            Toss Coin
          </button>
          <div className="count-container">
            <p className="count">Total: {totalCount}</p>
            <p className="count">Heads: {headsCount}</p>
            <p className="count">Tails: {tailsCount}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
