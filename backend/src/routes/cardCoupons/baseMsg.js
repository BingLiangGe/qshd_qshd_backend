/**
 *
 */
import React, { Component } from 'react';
import { Form, Col, Row, Modal } from 'antd';
import _ from 'lodash';
import moment from 'moment';

const FormItem = Form.Item;

const weeks = {
    MONDAY: '周一',
    TUESDAY: '周二',
    WEDNESDAY: '周三',
    THURSDAY: '周四',
    FRIDAY: '周五',
    SATURDAY: '周六',
    SUNDAY: '周日',
};

function removeRepeat(arr) {
    const obj = {};
    const noRepeatArr = [];
    let isRepeat = false;
    arr.forEach(v => {
        if (!obj[v]) {
            obj[v] = true;
            noRepeatArr.push(v);
        } else isRepeat = true;
    });
    return { noRepeatArr, isRepeat };
}

 // 加个0
function addZero(num) {
    return (Array(2).join(0) + num).slice(-2);
}

const styles = {
    tt: {
        borderTop: '1px solid #cccccc',
        padding: '20px 0',
    },
    wrap: {
        width: '300px',
        height: '500px',
        margin: '0 auto',
        marginBottom: '20px',
        border: '1px solid #fff'
    },
    inner: {
        width: '260px',
        height: '400px',
        backgroundColor: '#fff',
        margin: '0 auto',
        marginTop: '60px',
        borderRadius: '10px',
        position: 'relative',
        boxSizing: 'border-box',
        paddingTop: '40px',
        textAlign: 'center'
    },
    img: {
        position: 'absolute',
        width: '70px',
        height: '70px',
        borderRadius: '100px',
        top: '-35px',
        left: '50%',
        marginLeft: '-35px',
    },
    btn: {
        padding: '4px 8px',
        display: 'inline-block',
        borderRadius: '4px',
        color: '#fff',
        fontSize: '12px',
        marginBottom: '10px',
        marginTop: '10px'
    },
    line: {
        borderBottom: '1px dashed #ccc',
        paddingTop: '10px'
    },
    cover: {
        width: '230px',
        height: '100px',
        marginTop: '10px',
    },
    cover1: {
        width: '100px',
        height: '60px',
    }
};

export class BaseMsg extends Component {

  render() {
    const { detail, info: dispatchData } = this.props;
    const { card_type: type } = detail;
    const cardDetail = type ? detail[type.toLocaleLowerCase()] : 'cash';
    const info = _.get(cardDetail, 'base_info', {});
    const timetype = _.get(info, 'date_info.type', '');
    const dateFixedTerm = _.get(info, 'date_info.fixed_term', '');
    const dateFixedBeginTerm = _.get(info, 'date_info.fixed_begin_term', '');
    const begin = moment(parseInt(_.get(info, 'date_info.begin_timestamp', 0)) * 1000).format('YYYY.MM.DD');
    const end = moment(parseInt(_.get(info, 'date_info.end_timestamp', 0)) * 1000).format('YYYY.MM.DD');
    const limit = _.get(cardDetail, 'advanced_info.time_limit', []);
    const bgUrl = _.get(cardDetail, 'advanced_info.abstract.icon_url_list', []);
    const week = limit.reduce((pre, v) => {
        if (weeks[v.type]) return pre.concat([weeks[v.type]]);
    }, []);

    const { noRepeatArr, isRepeat } = removeRepeat(week);

    let useDay = '';
    if (noRepeatArr.length === 7) {
        useDay = `${noRepeatArr[0]} 至 ${noRepeatArr[noRepeatArr.length - 1]}`;
    } else useDay = noRepeatArr.join('、');

    let useTime = '';
    if (limit[0]) {
        const { begin_hour, begin_minute, end_hour, end_minute } = limit[0];
        if (!begin_hour && !begin_minute && !end_hour && !end_minute) {
            useTime = '全天';
        } else if (!isRepeat) {
            useTime = `${addZero(begin_hour)}:${addZero(begin_minute)}～${addZero(end_hour)}:${addZero(end_minute)}`;
        } else if (isRepeat) {
            const a = `${addZero(limit[1].begin_hour)}:${addZero(limit[1].begin_minute)}～${addZero(limit[1].end_hour)}:${addZero(limit[1].end_minute)}`;
            useTime = `${addZero(begin_hour)}:${addZero(begin_minute)}～${addZero(end_hour)}:${addZero(end_minute)} 、${a}`;
        }
    }
    return (
        <div>
            <Row>
                <Col span={10}>
                    <div style={{ ...styles.wrap, backgroundColor: info.color || '#fff' }}>
                        <div style={styles.inner}>
                            <img style={styles.img} src={info.logo_url} />
                            <h4>{info.brand_name || '---'}</h4>
                            <h2>{info.title || '---'}</h2>
                            <h5>{info.sub_title || '---'}</h5>
                            <span style={{ ...styles.btn, backgroundColor: info.color || '#fff' }}>立即使用</span>
                            <div>有效期：{timetype === 'DATE_TYPE_FIX_TIME_RANGE' ? `${begin}-${end}` : `领取后${dateFixedBeginTerm ? dateFixedBeginTerm : '当'}天生效${dateFixedTerm}天有效`}</div>
                            <div>可用时段：{useDay} | {useTime}</div>
                            <div style={styles.line} />
                            <img src={bgUrl[0]} style={styles.cover} />
                        </div>
                    </div>
                </Col>
                <Col span={14}>
                    <Row>
                        <Col span={12}><FormItem label="商户: " >{info.brand_name || '---'}</FormItem></Col>
                        <Col span={12}><FormItem label="卡券类型：" >{type}</FormItem></Col>
                    </Row>
                    <Row>
                        <Col span={12}><FormItem label="卡券颜色：" ><div style={{ width: '50px', height: '20px', backgroundColor: info.color || '#fff' }}></div></FormItem></Col>
                        <Col span={12}><FormItem label="卡券标题：" >{info.title || '---'}</FormItem></Col>
                    </Row>
                    <Row>
                        <Col span={12}><FormItem label="副标题：" >{info.sub_title || '---'}</FormItem></Col>
                        {type === 'DISCOUNT' ? <Col span={12}><FormItem label="折扣额度：" >{(100 - _.get(cardDetail, 'discount', 0)) / 10} 折</FormItem></Col> : null}
                    </Row>
                    <Row>
                        <Col span={12}><FormItem label="有效期：" >{timetype === 'DATE_TYPE_FIX_TIME_RANGE' ? `${begin}-${end}` : `领取后${dateFixedBeginTerm ? dateFixedBeginTerm : '当'}天生效${dateFixedTerm}天有效`}</FormItem></Col>
                        <Col span={12}><FormItem label="可用时段：" >{useDay} | {useTime}</FormItem></Col>
                    </Row>
                </Col>
            </Row>
            <Row>
                <h3 style={styles.tt}>商户介绍</h3>
                <Col span={8}><FormItem label="客服电话：" >{_.get(cardDetail, 'base_info.service_phone', '无')}</FormItem></Col>
                <Col span={8}><FormItem label="商户服务：" >无</FormItem></Col>
            </Row>
            <Row>
                <h3 style={styles.tt}>折扣券详情</h3>
                <Col span={8}>
                    <FormItem label="封面图片：" >
                        {bgUrl[0] ? <img src={bgUrl[0]} style={styles.cover1} /> : '无'}
                    </FormItem>
                </Col>
                <Col span={8}><FormItem label="封面简介：" >{info.title || '---'}</FormItem></Col>
                <Col span={8}><FormItem label="优惠说明：" >{info.description || '---'}</FormItem></Col>
            </Row>
            <Row>
                <h3 style={styles.tt}>门店信息</h3>
                <Col span={24}><FormItem label="适用门店：" >无</FormItem></Col>
            </Row>
            <Row>
                <h3 style={styles.tt}>使用设置</h3>
                <Col span={8}><FormItem label="库存：" >{_.get(cardDetail, 'base_info.sku.quantity', '---')}</FormItem></Col>
                <Col span={8}><FormItem label="领取限制：" >每个用户限制{info.get_limit || '---'}张</FormItem></Col>
                <Col span={8}><FormItem label="分享设置：" >{info.can_share ? '用户可以分享领券链接' : '不可分享'}</FormItem></Col>
                <Col span={8}><FormItem label="转赠设置：" >{info.can_give_friend ? '用户领卷后可以转赠其他好友' : '不可转增好友'}</FormItem></Col>
                <Col span={8}><FormItem label="销券方式：" >扫码核销，卡号和二维码</FormItem></Col>
                <Col span={8}><FormItem label="操作提示：" >{info.notice || '---'}</FormItem></Col>
            </Row>
            <Row>
                <h3 style={styles.tt}>消息通知</h3>
                <Col span={8}><FormItem label="内容设置" >无</FormItem></Col>
            </Row>
        </div>
    );
  }
}


export default BaseMsg;
