import React, { Component } from 'react';
import { connect } from 'dva';
import { Card, Radio, Spin } from 'antd';
import _ from 'lodash';
import mapOnLoad from '../../utils/map';
import { randomStr } from '../../utils/util';

const styles = {
    detail: {
        minHeight: '380px',
        overflow: 'hidden'
    },
    if: {
        border: 'none',
        height: '331px',
        width: '100%',
    },
    line: {
        position: "fixed",
        backgroundColor: "white",
        maxHeight: "90%",
        overflowY: "auto",
        top: "10px",
        right: "10px",
        width: "280px",
    }
};

class DeviceMap extends Component {
    constructor(props) {
        super(props);
        this.state = {
            value: [113.32058, 23.162637],
            mapDataGps: {},
            mapDataLbs: {},
            mapDataTrajectory: [],
            tabsIdx: "mapDataGps",
        };
        this.key = randomStr();
        this.lineKey = randomStr();
    }

    componentDidMount() {
        mapOnLoad(this.init);
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.batteryList.detailData !== this.props.batteryList.detailData && !this.state.isClicked) {
            const detailData = nextProps.batteryList.detailData || {};
            this.setState({ value: [detailData.longitude, detailData.latitude] });
        }
        if (this.state.tabsIdx === "mapDataGps" && this.state.isClicked) {
            const mapDataGps = nextProps.batteryList.mapDataGps || {};
            this.setState({ mapDataGps, value: [mapDataGps.longitude, mapDataGps.latitude] });
        }
        if (this.state.tabsIdx === "mapDataLbs" && this.state.isClicked) {
            const mapDataLbs = nextProps.batteryList.mapDataLbs || {};
            this.setState({ mapDataLbs, value: [mapDataLbs.longitude, mapDataLbs.latitude] });
        }
        if (this.state.tabsIdx === "mapDataTrajectory" && this.state.isClicked) {
            const mapDataTrajectory = nextProps.batteryList.mapDataTrajectory || [];
            this.setState({ mapDataTrajectory });
        }
    }

    componentDidUpdate(prevProps, prevState) {
        const { value, tabsIdx, mapDataTrajectory } = this.state;
        if (tabsIdx === "mapDataTrajectory") {
            this.addTrajectory()
        } else {
            if (!_.isEqual(prevState.value, value) && this.inited) {
                this.addMarkerBefore()
            }
        }
    }

    componentWillUnmount() {
        this.setState({
            mapDataGps: {},
            mapDataLbs: {},
            mapDataTrajectory: [],
            tabsIdx: "mapDataGps",
            isClicked: false
        })
        this.props.dispatch({
            type: "batteryList/clearMapMsg",
        })
    }

    removeAny = () => {
        this.map.clearMap()
    }

    addTrajectory = () => {
        let { mapDataTrajectory } = this.state
        let lineArr = []
        for (let i = 0; i < mapDataTrajectory.length; i++) {
            let item = mapDataTrajectory[i]
            item.longitude &&
                item.latitude &&
                (
                    mapDataTrajectory.length > (i + 1) &&
                    item.longitude < ((mapDataTrajectory[i + 1]).longitude + 1) &&
                    item.longitude > ((mapDataTrajectory[i + 1]).longitude - 1) &&
                    item.latitude < ((mapDataTrajectory[i + 1]).latitude + 1) &&
                    item.latitude > ((mapDataTrajectory[i + 1]).latitude - 1)) &&
                lineArr.push([item.longitude, item.latitude])
        }
        if (this.inited) {
            let _this = this
            this.removeAny()
            this.map = new window.AMap.Map(this.key, {
                resizeEnable: true,
                expandZoomRange: true,
                zoom: 20,
                zooms: [3, 20],
                center: lineArr[0] || this.state.value
            });

            this.addMarker({ msg: lineArr[0] })
            AMapUI.load(['ui/misc/PathSimplifier', 'lib/$'], function (PathSimplifier, $) {
                if (!PathSimplifier.supportCanvas) {
                    alert('当前环境不支持 Canvas！');
                    return;
                }
                var pathSimplifierIns2 = new PathSimplifier({
                    zIndex: 100,
                    //autoSetFitView:false,
                    map: _this.map, //所属的地图实例
                    getPath: function (pathData, pathIndex) {
                        return pathData.path;
                    },
                    getHoverTitle: function (pathData, pathIndex, pointIndex) {
                        if (pointIndex >= 0) {
                            //point 
                            return '时间: ' + new Date(parseInt(mapDataTrajectory[pointIndex].ctime) * 1000).toLocaleString().replace(/:\d{1,2}$/, ' ') + '<br/>经度: ' + pathData.path[pointIndex][0] + '<br/>纬度: ' + pathData.path[pointIndex][1];
                        }
                        return pathData.name + '<br/>时间点数量: ' + pathData.path.length;
                    },
                    renderOptions: {
                        renderAllPointsIfNumberBelow: -1, //绘制路线节点，如不需要可设置为-1
                        //轨迹线的样式
                        pathLineStyle: {
                            strokeStyle: 'red',
                            lineWidth: 6,
                            borderWidth: 0,
                            dirArrowStyle: true
                        },
                        //节点样式
                        keyPointStyle: {
                            radius: 3.5, //点的半径
                            fillStyle: "rgb(0,122,204)",  //填充色，比如 red, rgb(255, 0, 0), rgba(0, 0, 0, 1)等 
                            //strokeStyle: { string }, //描边色
                            //lineWidth: 7, //描边宽度

                        },
                        //巡航器样式
                        "pathNavigatorStyle": {
                            "initRotateDegree": 0,
                            "width": 16,
                            "height": 16,
                            "autoRotate": true,
                            "lineJoin": "round",
                            "content": "defaultPathNavigator",
                            "fillStyle": "#087EC4",
                            "strokeStyle": "#116394",
                            "lineWidth": 1,
                            "pathLinePassedStyle": {
                                "lineWidth": 6,
                                "strokeStyle": "#000000",
                                "borderWidth": 1,
                                "borderStyle": "#debfbf",
                                "dirArrowStyle": true
                            }
                        }
                    }
                });
                window.pathSimplifierIns = pathSimplifierIns2;
                //设置数据，模拟路线数据
                pathSimplifierIns2.setData([{
                    name: '电池使用轨迹',
                    path: lineArr
                }]);
                try {
                    //对第一条线路（即索引 0）创建一个巡航器
                var navg1 = pathSimplifierIns2.createPathNavigator(0, {
                    loop: true, //循环播放
                    speed: 1000 //巡航速度，单位千米/小时
                });
                }
                catch (err) {
                    return true
                }
                
                navg1.start();
            });

        }
    }

    addMarkerBefore = () => {
        const { value } = this.state
        if (!!value[0]) {
            this.map = new window.AMap.Map(this.key, {
                resizeEnable: true,
                zoom: 12,
                center: value
            });
            this.addMarker({ lnglat: value });
        } else {
            this.addMarker({ lnglat: [113.32058, 23.162637] });
        }
    }

    addMarker = e => {
        this.removeAny()
        this.marker = new window.AMap.Marker({
            icon: 'http://webapi.amap.com/theme/v1.3/markers/n/mark_b.png',
            position: e.msg || e.lnglat,
            map: this.map
        });
    }

    init = () => {
        initAMapUI()
        const { value } = this.state;
        this.inited = true;
        this.map = new window.AMap.Map(this.key, {
            resizeEnable: true,
            zoom: 12,
            center: value && value.length ? value : [113.32058, 23.162637]
        });
    }

    changeMapTabs = (e) => {
        let idx = e.target.value;
        this.setState({ isClicked: true, tabsIdx: idx })
        let testVal = JSON.stringify(this.state[idx])
        if (testVal !== "{}" && testVal !== "[]") {
            if (idx === "mapDataTrajectory") {
                this.addTrajectory()
            } else {
                this.addMarkerBefore()
            }
        } else {
            this.props.dispatch({
                type: "batteryList/getMapMsg",
                payload: idx
            })
        }

    }

    render() {
        const { loading } = this.props;
        return (
            <Card title="设备位置" style={styles.detail}>
                <div id={this.key} style={styles.if}></div>
                {/* <div id={this.lineKey} style={styles.if}></div> */}
                {
                    this.state.isClicked
                        ? <Spin spinning={loading.effects['batteryList/getMapMsg']} size="large" className="map_loading_icon"></Spin>
                        : null
                }
                <Radio.Group defaultValue={this.state.tabsIdx} buttonStyle="solid" className="map_detail_buttons_container" onChange={this.changeMapTabs}>
                    <Radio.Button className="map_detail_buttons" value="mapDataGps">GPS</Radio.Button>
                    <Radio.Button className="map_detail_buttons" value="mapDataLbs">LBS</Radio.Button>
                    <Radio.Button className="map_detail_buttons" value="mapDataTrajectory">轨迹</Radio.Button>
                </Radio.Group>
            </Card>
        );
    }
}

DeviceMap.propTypes = {
};

export default connect(({ batteryList, loading }) => ({ batteryList, loading }))(DeviceMap);

