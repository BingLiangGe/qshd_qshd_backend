/**
 * @Description: 用户分布地图
 * @author pdl
 * @date 2020/5/8
*/

import React from 'react'
import PropTypes from 'prop-types'
import { MapChart } from '../../components/charts'

class MyMapChart extends React.Component {

    constructor(props, context) {
        super(props)
        this.state = {
            width: 400,
            height: 400,
            mapType: 1 //1: 省, 2: 市
        }
    }

    refReady = d => {
        d ? this.setState({
            width: d.offsetWidth,
            height: d.offsetHeight
        }) : null
    }

    onMapSelect = (name, resolve) => {
        try {
            const { dispatch, provinceData } = this.props
            if (name === "china") {
                resolve && resolve(provinceData)
                this.setState({ mapType: 1 })
            } else {
                new Promise((resolve, reject) => {
                    name && dispatch({
                        type: "flexDashboard/batteryCityData",
                        payload: {
                            province: name
                        },
                        resolve
                    })
                })
                .then(res => {
                    this.setState({ mapType: 2 })
                })
            }

        } catch (e) {
            console.log(e)
        }
    }

    render() {
        const { width, height, mapType } = this.state
        const { provinceData, cityData } = this.props
        const data = mapType === 2 && cityData ? cityData : provinceData
        // const { chart: { height } } = this.context.theme
        const max = [].reduce.call(data || this, (p, v) => p > v.count ? p : v.count, 0)
        return (
            <div>
                <div ref={this.refReady}>
                    <MapChart data={data} max={max} min={0} height={height} width={width} onSelect={this.onMapSelect}
                              select={true}/>
                </div>
            </div>
        )
    }
}

MyMapChart.contextTypes = {
    // theme: PropTypes.object
}

export default MyMapChart

