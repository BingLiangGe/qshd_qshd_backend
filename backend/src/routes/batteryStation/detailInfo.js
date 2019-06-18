/**
 * 设备基本信息
 */
import React, { Component } from 'react';
import { Input, Card, Row, Col, Form, Switch, Button } from 'antd';
import { getDeviceStatus, getOnlineStatus } from '../../utils/util';
import MapLocation from './mapLocation';
// import StreetSelect from '../../components/StreetSelect';
import StreetSelect from '../../components/areaSelect';
import { tableDecorator } from "../../components/tableDecorator";
import BatteryDetailFilter from "./batteryDetailFilter"
import BatteryDetailTable from "./batteryDetailTable"

const styles = {
    detail: {
        width: '100%',
        minHeight: '380px',
        overflow: 'hidden',
        marginBottom: '20px'
    },
    rowContainer: {
        padding: '0 20px'
    },
    rowStyle: {
        paddingTop: '15px'
    },
    col: {
        marginTop: '1em'
    },
    p: {
        lineHeight: '28px'
    },
    label: {
        marginBottom: '5px',
        marginTop: '1.5em'
    },
    img: {
        width: '8em',
        height: '8em'
    },
    colStyle: {
        border: '1px solid #cccccc',
        padding: '0px',
        paddingBottom: '30px',
        marginBottom: '20px',
        marginRight: '15px'
    },
    tt: {
        backgroundColor: '#3a94d2',
        padding: '4px 8px',
    },
    ht: {
        display: 'inline-block',
        color: 'white',
    },
    ic: {
        float: 'right',
        color: 'white',
        marginTop: '4px',
        cursor: 'pointer'
    },
    it: {
        padding: '4px 8px',
    },
    container: {
        width: '100%',
        minHeight: '400px',
        padding: '1px',
        overflow: 'hidden'
    },
    tabs: {
        padding: '0 17px',
    },
};

class DetailInfo extends Component {

    state = {
        detailData: {},
        queryData: {},
    }

    queryChange = queryDataVal => {
        const { queryData } = this.state
        this.setState({ queryData: { ...queryData, ...queryDataVal } });
    }

    componentWillReceiveProps(nextProps) {
        const { detailData } = nextProps.batteryStation;
        if (detailData !== this.props.batteryStation.detailData) {
            this.setState({ detailData });
            const { longitude, latitude, province, city, area, street } = detailData;
            this.map ? this.map.setData({ value: [longitude, latitude], inputValue: '' }) : null;
            // this.area ? this.area.setValue([province, city, area, street], "street") : null;
            this.area ? this.area.setValue([province, city, area], "street") : null;
        }
    }

    getValue = () => {
        return [this.state.detailData, this.map.getValue(), this.area.getValue()];
    }

    onInputChange = e => {
        const { target: { name, value } } = e;
        const { detailData } = this.state;
        this.setState({ detailData: { ...detailData, [name]: value } });
    }

    switchChange = (v) => {
        const { detailData } = this.state;
        this.setState({ detailData: { ...detailData, showInClient: v } });
    }

    renderItem(label, key, render) {
        const { detailData } = this.state;
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                <p style={styles.p}>{
                    detailData ? render ? render(detailData[key], detailData) : (detailData[key] || "---") : ''
                }</p>
            </Col>
        );
    }

    renderInput(label, value, key) {
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                {key ?
                    <Input
                        name={key}
                        value={value}
                        onChange={this.onInputChange}
                    /> : value
                }
            </Col>
        );
    }

    renderComponentItem(label, component) {
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                {component}
            </Col>
        );
    }


    parseServiceDetails = ({ discountType, giveList, promotionList }) => {
        if (discountType === 0) return '无优惠';
        if (discountType === 1) {
            let result = '';
            promotionList.forEach((obj) => {
                result += `${obj.fee}元/${obj.num}天；`;
            });
            return result.substr(0, result.length - 1);
        }
        if (discountType === 2) {
            let result = '';
            giveList.forEach((obj) => {
                result += `满${obj.fullNum}天，赠送${obj.giveNum}天；`;
            });
            return result.substr(0, result.length - 1);
        }
    }

    renderFeeStandard = () => {
        const { detailData } = this.state;
        const { feeStandard } = detailData;
        if (!feeStandard) {
            return (
                <Col span={8} style={styles.col}>
                    <p style={styles.label}>收费模式: </p>
                    <div>该地区暂无收费模式</div>
                </Col>
            );
        }
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>收费模式:</p>
                <div style={styles.colStyle}>
                    <div style={styles.tt}>
                        <h3 style={styles.ht}>{feeStandard.name}</h3>
                    </div>
                    <div style={styles.it}><span>基础单价：</span>{`${feeStandard.price}元/天`}</div>
                    <div style={styles.it}><span>押金金额：</span>{`￥${feeStandard.deposit}`}</div>
                    <div style={styles.it}><span>优惠信息：</span>{this.parseServiceDetails(feeStandard)}</div>
                </div>
            </Col>
        );
    }

    render() {
        const { detailData, queryData } = this.state;
        const { dispatch, loading, batteryStation } = this.props
        const { name, address, remarks, sno, showInClient, settlementDay, onlineStatus } = detailData;

        return (
            <div>
            <Card title="基本信息" style={styles.detail}>
                <div style={styles.rowContainer}>
                    <Form layout="vertical">
                        <Row gutter={16} style={styles.rowStyle}>
                            {this.renderInput('站点名称', name, 'name')}
                            {this.renderItem('柜门数量', 'doors')}
                            {this.renderItem('剩余电池数量', 'batterys')}

                            {this.renderComponentItem('站点经纬度', <MapLocation ref={d => this.map = d} />)}
                            {this.renderComponentItem('所属行政区', <StreetSelect
                                ref={d => this.area = d}
                                placeholder="请选择所属行政区"
                            />)}
                            {this.renderInput('详细地址', address, 'address')}

                            {this.renderInput('备注', remarks, 'remarks')}

                            {this.renderItem('机柜状态', 'workStatus', getDeviceStatus)}
                            {this.renderItem('在线状态', 'onlineStatus', getOnlineStatus)}
                            {this.renderComponentItem('是否展示在用户端', <Switch checkedChildren="是" unCheckedChildren="否" checked={showInClient} onChange={this.switchChange} />)}
                            {onlineStatus === 1 && this.renderItem('iccid', "iccid")}
                            {onlineStatus === 1 && this.renderItem('消防固件版本', "fireDeviceVer")}
                            {this.renderItem('离线时间', "offLineTime")}
                            {this.renderItem('柜子负责人的用户名', "userName")}
                            {this.renderItem('柜子负责人电话', "mobile")}
                        </Row>
                        {this.renderComponentItem('二维码', <img src={`/qrcode/${sno}.jpg`} style={styles.img} />)}
                        {this.renderFeeStandard()}
                        {/*{this.renderInput('电费结算日', settlementDay, 'settlementDay')}*/}
                    </Form>
                </div>
            </Card>
                <br />
                <Card
                    hoverable
                    title="用户等待时长统计列表"
                    bodyStyle={styles.container}
                >
                    <div style={styles.tabs}>
                        {/* <BatteryDetailFilter
                            loading={loading}
                            batteryStation={batteryStation}
                            query={this.queryChange}
                            dispatch={dispatch}
                            exportTitle={'firmwareBatteryDetailExport'}
                        /> */}
                        <BatteryDetailTable
                            batteryStation={batteryStation}
                            queryData={queryData}
                            loading={loading}
                            queryChange={this.queryChange}
                            dispatch={dispatch}
                            exportTitle={'firmwareBatteryDetailExport'}
                        />
                    </div>
                </Card>
            </div>
        );
    }
}

export default DetailInfo;

