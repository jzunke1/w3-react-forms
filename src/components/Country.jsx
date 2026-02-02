import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import Medal from './Medal'

function Country({ id, name, gold, silver, bronze, medals, onDelete, onUpdateMedal }) {
    function handleDelete() {
        onDelete(id)
    }

    const medalCounts = { gold, silver, bronze };

    function handleIncrement(medalType) {
        onUpdateMedal(id, medalType, 1);
    }

    function handleDecrement(medalType) {
        onUpdateMedal(id, medalType, -1);
    }

    return (
        <div className="country-card">
            <div className="country-header">
                <h3 className="country-name" style={{ fontSize: '1.5rem' }}>{name}</h3>
                <h3 className="country-id">{gold + silver + bronze}</h3>
                <button type="button" className="delete-btn" onClick={handleDelete} title="Delete country">
                    <FontAwesomeIcon icon={faTrash} />
                </button>
            </div>
            <hr />
            <div className="country-medals">
                {medals.map((medal) => (
                    <Medal 
                        key={medal.id} 
                        name={medal.name} 
                        count={medalCounts[medal.name]}
                        onIncrement={() => handleIncrement(medal.name)}
                        onDecrement={() => handleDecrement(medal.name)}
                    />
                ))}
            </div>
        </div>
    )
}

export default Country