import React, { Component } from 'react';
import { connect, List } from 'dva';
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
        const { value, tabsIdx, mapDataGps, mapDataLbs } = this.state;
        if (tabsIdx === "mapDataTrajectory") {
            this.addTrajectory()
        } else {
            if (this.state.isClicked && (tabsIdx === "mapDataGps" && JSON.stringify(mapDataGps) === "{}") || (tabsIdx === "mapDataLbs" && JSON.stringify(mapDataLbs) === "{}")) return
            if (this.inited) {//!_.isEqual(prevState.value, value) && 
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
            isClicked: false,
            detailData: {}
        })
        this.props.dispatch({
            type: "batteryList/clearMapMsg",
        })
    }

    removeAny = () => {
        this.map.clearMap()
    }

    addTrajectory = () => {
        if (this.graspRoad || this.state.mapDataTrajectory.length < 1) return
        let { mapDataTrajectory } = this.state
        let lineArr = []
        let graspRoadArr = []
        for (let i = (mapDataTrajectory.length - 1); i > 0; i--) {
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
            graspRoadArr.push({ "x": item.longitude, "y": item.latitude, "sp": 10, "ag": 360, "tm": (mapDataTrajectory[0].ctime - item.ctime) })
        }
        if (this.inited) {
            let _this = this
            let graspRoad
            this.removeAny()
            this.map = new window.AMap.Map(this.key, {
                resizeEnable: true,
                expandZoomRange: true,
                zoom: 20,
                zooms: [3, 20],
                center: lineArr[0] || this.state.value
            });

            //轨迹纠正
            if (!graspRoad) {
                graspRoad = new window.AMap.GraspRoad()
            }
            graspRoad.driving(graspRoadArr, function (error, result) {
                if (!error) {
                    var path2 = [];
                    var newPath = result.data.points;

                    for (var i = 0; i < newPath.length; i += 1) {
                        path2.push([newPath[i].x, newPath[i].y])
                    }
                    _this.drawGraspRoad(path2)
                    _this.map.setFitView()
                } else {
                    _this.drawGraspRoad(lineArr)
                }
            })

        }
    }

    drawGraspRoad = (dataMsg) => {
        let _this = this
        this.addMarker({ msg: dataMsg[0] })
        this.addMarker({ msg: dataMsg[dataMsg.length - 1], showAnimation: true })
        // _this.addMarker({ msg: path2[path2.length - 1], animation: true})

        this.graspRoad = AMapUI.load(['ui/misc/PathSimplifier', 'lib/$'], function (PathSimplifier, $) {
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
                        return /*'时间: ' + new Date(parseInt(ctimeArr[pointIndex]) * 1000).toLocaleString().replace(/:\d{1,2}$/, ' ')  + '<br/>*/'经度: ' + pathData.path[pointIndex][0] + '<br/>纬度: ' + pathData.path[pointIndex][1];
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
                path: dataMsg
            }]);
            try {
                //对第一条线路（即索引 0）创建一个巡航器
                var navg1 = pathSimplifierIns2.createPathNavigator(0, {
                    loop: false, //循环播放
                    speed: 1000 //巡航速度，单位千米/小时
                });
            }
            catch (err) {
                return true
            }

            navg1.start();
        });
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
        let _this = this
        !e.showAnimation && this.removeAny()
        this.marker = new window.AMap.Marker({
            icon: 'http://webapi.amap.com/theme/v1.3/markers/n/mark_b.png',
            position: e.msg || e.lnglat,
            map: _this.map,
        });
        e.showAnimation && this.marker.setAnimation('AMAP_ANIMATION_BOUNCE');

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
        const { tabsIdx } = this.state
        const mapDataGps = this.props.batteryList.mapDataGps
        let longitude = JSON.stringify(mapDataGps) !== "{}" ? mapDataGps.longitude : this.props.batteryList.detailData.longitude
        let latitude = JSON.stringify(mapDataGps) !== "{}" ? mapDataGps.latitude : this.props.batteryList.detailData.latitude
        let address = JSON.stringify(mapDataGps) !== "{}" ? mapDataGps.address : this.props.batteryList.detailData.address
        if(tabsIdx === "mapDataLbs") {
            longitude = this.props.batteryList.mapDataLbs.longitude
            latitude = this.props.batteryList.mapDataLbs.latitude
            address = this.props.batteryList.mapDataLbs.address
        }else if(tabsIdx === "mapDataTrajectory") {
            const mapDataTrajectory = this.props.batteryList.mapDataTrajectory[0]
            longitude = mapDataTrajectory ? mapDataTrajectory.longitude : ""
            latitude = mapDataTrajectory ? mapDataTrajectory.latitude : ""
            address = mapDataTrajectory ? mapDataTrajectory.address : ""
        }
        return (
            <Card title="设备位置" style={styles.detail}>
                <div id={this.key} style={styles.if}></div>
                {/* <div id={this.lineKey} style={styles.if}></div> */}
                {
                    this.state.isClicked
                        ? <Spin spinning={loading.effects['batteryList/getMapMsg']} size="large" className="map_loading_icon"></Spin>
                        : null
                }
                <div>
                    <div style={{"paddingLeft": "10px", "paddingTop": "10px"}}><span>经度: {longitude || "---"}</span><span style={{"paddingLeft": "20px"}}>纬度: {latitude || "---"}</span></div>
                    <div style={{"paddingLeft": "10px", "paddingBottom": "10px", "paddingRight": "10px"}}>电池位置: {address || "---"}</div>
                </div>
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

