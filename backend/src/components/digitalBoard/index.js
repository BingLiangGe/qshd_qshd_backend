/**
 * 数字看板
 */
import React, { Component } from 'react'
import PropTypes from 'prop-types'
import cass from 'classnames'
import { Icon, Tooltip } from 'antd'
import _ from 'lodash'
import { isSuccess } from '../../configs/error'
import css from './style.less'

class DigitalBoard extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            data: {},
            display: [],
            queryData: props.queryData
        }
    }

    componentWillMount() {
        this.query()
    }

    componentWillReceiveProps(nextProps) {
        this.setState({ queryData: nextProps.queryData })
    }

    componentDidUpdate(prevProps, prevState) {
        if (!_.isEqual(prevState.queryData, this.state.queryData)) {
            this.query()
        }
    }

    async query() {
        const { query } = this.props
        let { queryData } = this.state
        if (!queryData || !queryData.productId) queryData = undefined
        const res = await query(queryData)
        if (isSuccess(res)) {
            this.setState({
                data: res.data,
                display: res.display
            })
        } else {
            throw res
        }
    }

    render() {
        const { name, dataKey, type, tip } = this.props
        const { data } = this.state
        const d = (typeof dataKey === 'function' ? dataKey(data) : data[dataKey]) || 0
        const num = typeof d === 'object' ? d.data : d
        const increase = typeof d === 'object' ? d.odd : null
        return (
            <div className={cass('digitalBoard', css.main, type)}>
                <div className="digitalBoard-img">
                    {
                        tip ?
                            <Tooltip title={tip}>
                                <Icon type="question-circle-o"
                                      style={{ fontSize: "20px", position: "absolute", left: "10px", top: "10px" }}/>
                            </Tooltip>
                            : null
                    }
                </div>
                <div>
                    <span className={cass(css.title, 'digitalBoard-title')}>{name}</span>
                    <div className={cass(css.text, 'digitalBoard-text')}>
                        {num}
                        {
                            increase !== null ?
                                <span className={cass(css.span, 'digitalBoard-span')}>
									<Icon type={increase < 0 ? 'arrow-down' : 'arrow-up'}/>
                                    {Math.abs(increase)}
								</span> : null
                        }
                    </div>
                </div>
            </div>
        )
    }
}

DigitalBoard.propTypes = {
    query: PropTypes.func, // 请求数据方法
    name: PropTypes.string, // 标题
    dataKey: PropTypes.string // 数据的key
}

export default DigitalBoard
