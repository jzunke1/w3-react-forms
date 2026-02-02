function Medal({ name, count, onIncrement, onDecrement }) {
    return (
        <div className="medal-row">
            {name} medals: 
            <button className="medal-btn" onClick={onDecrement} disabled={count === 0}>-</button>
            <span style={{ margin: '0 8px' }}>{count}</span>
            <button className="medal-btn" onClick={onIncrement}>+</button>
        </div>
    )
}

export default Medal
