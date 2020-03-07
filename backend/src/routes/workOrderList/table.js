/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/workOrderList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import { api } from "../../services/workOrderList"
import Pc from "../../components/permissionControl"
import PopconfirmCustom from "@/components/PopconfirmCustom"

`
任重道远:
private Integer id;
/**
 *  标题
 */
private String title;
/**
 *  描述
 */
private String docDescribe;
/**
 *  工单类型id
 */
private Object docType;
/**
 *  受理人id 关联 sys_user表
 */
private Integer receiverId;
/**
 *  抄送人id（可能是多个","分隔）
 */
private String copyGive;
/**
 *  抄送人名称（可能是多个","分隔）
 */
private String copyGiveName;
/**
 *  优先级 0 低；1 中；2 高；3 紧急
 */
private Integer priority;
/**
 *  期望时效（小时）
 */
private Integer expectedTime;
/**
 *  工单状态 0 处理中；1 已解决；2 已关闭
 */
private Integer status;
/**
 *  原因
 */
private String reason;
/**
 *  改善意见
 */
private String opinion;

/**
 * 受理人名称
 */
private String receiverName;
/**
 * 创建人id
 */
private Integer createPeopleId;

/**
 *  创建人名称
 */
private String createPeopleName;

/**
 *  已耗时/处理时长
 */
private Integer timeConsum;

/** 处理结果 */
private String procesResult;

/**
 * 创建时间
 */
@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss",timezone="GMT+8")
private Date ctime;

/** 是否查看 0 未读；1 已读 */
private Integer look;

/**
 * 多个文件上传
 */
private List<MultipartFile> imgs;


/**
 *  省
 */
private String province;
/**
 *  市
 */
private String city;
/**
 * 区 区
 */
private String area;
/**
 * 设备sno 关联柜子sno
 */
private String sno;
/**
 * 站点名
 */
private String name;

/**
 * 仓门编号 仓门编号
 */
private Integer door;
/**
 * 故障 多个用";"分隔
 */
private String fault;
/**
 * 代理商/服务商名称 商家名称
 */
private String corporateName;
/**
 * 商家类型   0 代理商；1 运营商；2 租赁商
 */
private Integer corporateType;
/**
 * 商家id
 */
private Integer corporateId;

/**
 * 订单条码
 */
private String barCode;
/**
 * 订单状态
 */
private Integer orderStatus;

/**
 * 附件集合
 */
private List<DocImgDto> list;

/**
 * 备注人
 */
private String remarkPeople;

/**
 * 备注人id
 */
private String remarkUserId;
/**
 * 备注
 */
private String remark;
/**
 * 评价 评价 1标识1颗星，2标识2颗星，以此类推，最高5颗星
 */
private int evaluate;
/**
 * 关闭状态 默认 0 未关闭； 1 已关闭
 */
private Integer closeStatus;

/**
 * 订单号
 */
private String orderNo;
/**
 * 订单用户id
 */
private Integer orderUserId;
/**
 * 手机号
 */
private String mobile;
/**
 * 订单创建时间
 */
private Date orderCtime;
/**
 * 订单类型  0 单电；1 双电
 */
private Integer

任重道远:
/**
 * 订单类型  0 单电；1 双电
 */
private Integer orderType;

/** 部门id */
private Integer departmentId;

/** 分页 开始时间 */
private Date beginTime;

/** 结束时间 */
private Date endTime;

/** backend操作人id ，查询列表要传 */
private Integer operatorSysUserID;

/** db小程序id */
private Integer dbSysUserId;

/**  工单状态 0 未解决；1 已解决；（运营后台用户手动操作） */
private Integer solveFlag;

`
export const columns = [
    {
        title: '工单标题',
        key: 'title',
        dataIndex: 'title',
        render: t => t || "---"
    },
    {
        title: '地域',
        key: 'province',
        dataIndex: 'province',
        render: (t, r) => t ? t + (r.city ? "-" + r.city : "") + (r.erea ? "-" + r.erea : "") : "---"
    },
    {
        title: '关联设备sno',
        key: 'sno',
        dataIndex: 'sno',
        render: t => t || "---"
    },
    {
        title: '类型',
        key: 'docType',
        dataIndex: 'docType'
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        render: t => t === 0 ? "处理中" : t === 1 ? "已解决" : t === 2 ? "已关闭" : "---"
    },
    {
        title: '优先级',
        key: 'priority',
        dataIndex: 'priority',
        render: t => t === 0 ? "低" : t === 1 ? "中" : t === 2 ? "高" : t === 3 ? "紧急" : "---"
    },
    {
        title: '发布人',
        key: 'createPeopleName',
        dataIndex: 'createPeopleName',
        render: t => t || "---"
    },
    {
        title: '受理人',
        key: 'receiverName',
        dataIndex: 'receiverName',
        render: t => t || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '已耗时',
        key: 'timeConsum',
        dataIndex: 'timeConsum',
        render: t => t || "---"
    },
    {
        title: '评分',
        key: 'evaluate',
        dataIndex: 'evaluate',
        render: t => t ? <div>
            <span style={ { color: "red" } }>{ "★".repeat(t) }</span>
            <span style={ { color: "#DEDFDA" } }>{ "☆".repeat(5 - t) }</span>
        </div> : "---"
    },
    {
        title: '操作',
        key: 'opt'
    }
]

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'workOrderList/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            {/*TODO 更改API地址*/ }
            <Pc url={ api.update }>
                <a onClick={ () => this.props.toggleDetailModal({ id: record }) }>详情</a>
            </Pc>
            <Pc url={ api.update }>
                <a onClick={ () => this.props.toggleModal({ id: record }) } style={ { marginLeft: "10px" } }>编辑</a>
            </Pc>
            {
                record.deleted === 0 && !record.dNumber ?
                    <Pc url={ api.remove }>
                        <PopconfirmCustom
                            title="你确定要删除该部门?"
                            onPopOk={ () => this.props.deleteItem(record.id) }
                        >
                            <a style={ { marginLeft: "10px" } }>删除</a>
                        </PopconfirmCustom>
                    </Pc>
                    : null
            }
        </div>
    )

    render() {
        const { select, selectedRowKeys, workOrderList: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={ tableScrollWidth(newColumns.length) }
                    dataSource={ list }
                    columns={ newColumns }
                    pagination={ getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    }) }
                    // rowSelection={rowSelection}
                    loading={ loading.effects[this.queryApi] }
                    { ...props }
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable

