import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Button } from "antd"


const styles = {
    but: {
        marginRight: '1em'
    },
}

class FilterBottons extends Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { search, reset } = this.props

        return (
            <div>
                {
                    search ?
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={search}
                            icon="search"
                            className="search"
                        >搜索</Button>
                        : null
                }
                {
                    reset ? <Button onClick={reset} icon="sync" style={styles.but}>重置</Button> : null
                }
                {
                    search ? <Button onClick={() => search(1)} icon="reload">刷新</Button> : null
                }
            </div>
        )
    }
}

FilterBottons.propTypes = {

}

export default FilterBottons