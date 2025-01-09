<template>
  <div :class="$style.div">
    <div :class="$style.leftSidebarWrapper">
      <div :class="$style.leftSidebar">
        <div :class="$style.div1">
          <div :class="$style.div2" />
          <div :class="$style.sidebarTopOptions">
            <div :class="$style.div3" />
            <img :class="$style.icon" alt="" src="/@2x.png" />
            <a :class="$style.a">搜索</a>
          </div>
        </div>
        <div :class="$style.account">
          <img :class="$style.icon1" alt="" src="/.svg" />
          <img :class="$style.hoverIcon" alt="" src="/hover@2x.png" />
          <div :class="$style.settings">
            <div :class="$style.accountSetting">
              <div :class="$style.div4">账号设置</div>
            </div>
            <div :class="$style.settingOptions">
              <div :class="$style.div5" />
              <div :class="$style.div6">个人资料</div>
            </div>
            <Privacy prop="隐私设置" prop1="/-1.svg" prop2="应用设置" />
            <div :class="$style.settingOptions1">
              <div :class="$style.div7" />
              <div :class="$style.div6">语音设置</div>
            </div>
            <div :class="$style.appearance">
              <div :class="$style.div9">外观设置</div>
            </div>
          </div>
          <Privacy prop="通知设置" prop1="/-1.svg" prop2="关于我们" />
          <div :class="$style.appearance">
            <div :class="$style.div9">版本介绍</div>
          </div>
          <div :class="$style.support">
            <div :class="$style.supportOptions">
              <div :class="$style.div9">更新记录</div>
              <img :class="$style.icon2" alt="" src="/-1.svg" />
              <div :class="$style.div9">帮助中心</div>
              <img :class="$style.icon2" alt="" src="/-1.svg" />
              <div :class="$style.div9">客服中心</div>
              <img :class="$style.icon2" alt="" src="/-1.svg" />
              <div :class="$style.div14">退出登录</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <img :class="$style.icon5" alt="" src="/1@2x.png" />
    <main :class="$style.sidebarBottom">
      <div :class="$style.div15" />
      <img :class="$style.icon6" alt="" src="/-3@2x.png" />
      <section :class="$style.backupStatus">
        <div :class="$style.backupStatusOptions">
          <div :class="$style.backupOptions">
            <div :class="$style.backupDetails">
              <div :class="$style.personalBackup">
                <div :class="$style.personalBackupDetails">
                  <div :class="$style.dataBackup">
                    <a :class="$style.a1">个人资料</a>
                    <div :class="$style.userBackup">
                      <div :class="$style.userDetails">
                        <div :class="$style.div16" />
                        <div :class="$style.backupItems">
                          <div :class="$style.userName">
                            <div :class="$style.div17">亮亮</div>
                          </div>
                          <Component1 prop="/-17.svg" bT="编辑个人资料" />
                        </div>
                        <div :class="$style.backupItemsDetails">
                          <img :class="$style.icon7" alt="" src="/2.svg" />
                          <div :class="$style.itemOptions">
                            <div :class="$style.itemOptionNames">
                              <div :class="$style.div18">昵称</div>
                              <div :class="$style.div19">亮亮</div>
                            </div>
                            <div :class="$style.itemOptionNames1">
                              <div :class="$style.div20">自我介绍</div>
                              <div :class="$style.div21">
                                我是一只阿拉斯加，我叫小托
                              </div>
                            </div>
                            <div :class="$style.itemOptionNames">
                              <div :class="$style.div20">手机号码</div>
                              <div :class="$style.div23">
                                您还没有添加手机号码
                              </div>
                            </div>
                            <div :class="$style.itemOptionNames1">
                              <div :class="$style.div24">第三方账号绑定</div>
                              <div :class="$style.div23">
                                您还没有绑定任何第三方账号
                              </div>
                            </div>
                          </div>
                          <div :class="$style.itemButtons">
                            <Component1
                              divWidth="unset"
                              prop="/-17-1.svg"
                              bT="编辑"
                              bTWidth="unset"
                              bTFlex="unset"
                              bTMinWidth="29px"
                            /><Component1
                              divWidth="unset"
                              prop="/-17-1.svg"
                              bT="编辑"
                              bTWidth="unset"
                              bTFlex="unset"
                              bTMinWidth="29px"
                            /><Component1
                              divWidth="unset"
                              prop="/-17-1.svg"
                              bT="添加"
                              bTWidth="unset"
                              bTFlex="unset"
                              bTMinWidth="29px"
                            /><Component1
                              divWidth="unset"
                              prop="/-17-1.svg"
                              bT="添加"
                              bTWidth="unset"
                              bTFlex="unset"
                              bTMinWidth="29px"
                            />
                          </div>
                        </div>
                      </div>
                      <div :class="$style.div26">
                        <div :class="$style.avatarShapes">
                          <div :class="$style.div27" />
                          <img
                            :class="$style.icon8"
                            loading="lazy"
                            alt=""
                            src="/-2@2x.png"
                          />
                          <div :class="$style.div28" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div :class="$style.div29">密码</div>
                  <Component1
                    divWidth="unset"
                    prop="/-17-5.svg"
                    bT="更改密码"
                    bTWidth="unset"
                    bTFlex="unset"
                    bTMinWidth="57px"
                  />
                </div>
                <img
                  :class="$style.icon9"
                  loading="lazy"
                  alt=""
                  src="/-5-1.svg"
                />
              </div>
            </div>
            <img
              :class="$style.icon10"
              loading="lazy"
              alt=""
              src="/-3@2x.png"
            />
          </div>
          <div :class="$style.privacySettings">
            <h3 :class="$style.h3">隐私设置</h3>
            <DirectMessages prop="私信（是否允许非好友向您发送信息）" />
            <div :class="$style.friendRequests">
              <div :class="$style.div30">谁可以把您添加为好友</div>
              <div :class="$style.friendRequestDropdown">
                <Component2
                  divPosition="absolute"
                  divGap="20px"
                  divTop="0px"
                  divLeft="0px"
                  divWidth="100%"
                  prop="所有人"
                  divWidth1="unset"
                  divAlignSelf="unset"
                  divMinWidth="49px"
                />
                <img
                  :class="$style.icon11"
                  loading="lazy"
                  alt=""
                  src="/-5-1.svg"
                />
              </div>
            </div>
          </div>
          <div :class="$style.voiceSettings">
            <div :class="$style.voiceSettingHeader">
              <h3 :class="$style.h31">语音设置</h3>
            </div>
            <div :class="$style.micInputParent">
              <DirectMessages
                directMessagesAlignSelf="unset"
                prop="选择麦克风"
                directMessagesFlex="1"
                directMessagesMinWidth="208px"
                divDisplay="inline-block"
                divMinWidth="61px"
              />
              <div :class="$style.volumeSlider">
                <div :class="$style.div31">麦克风输入音量</div>
                <img :class="$style.icon12" alt="" src="/-6.svg" />
              </div>
            </div>
            <div :class="$style.speakerDropdownParent">
              <div :class="$style.speakerDropdown">
                <DirectMessages
                  directMessagesAlignSelf="stretch"
                  prop="选择扬声器"
                  directMessagesFlex="unset"
                  directMessagesMinWidth="unset"
                  divDisplay="inline-block"
                  divMinWidth="61px"
                />
                <div :class="$style.microphoneTest">
                  <div :class="$style.div32">麦克风测试</div>
                  <div :class="$style.testButtonContainerParent">
                    <div :class="$style.testButtonContainer">
                      <div :class="$style.testButtonWrapper">
                        <Component1
                          divWidth="unset"
                          prop="/-17-5.svg"
                          bT="检查一下"
                          bTWidth="unset"
                          bTFlex="unset"
                          bTMinWidth="57px"
                        />
                      </div>
                      <div :class="$style.soundVisualizer">
                        <div :class="$style.visualizerBars">
                          <img
                            :class="$style.icon13"
                            loading="lazy"
                            alt=""
                            src="/-4.svg"
                          />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                          <img :class="$style.icon13" alt="" src="/-4.svg" />
                        </div>
                      </div>
                      <div :class="$style.activeBar">
                        <img :class="$style.icon30" alt="" src="/-4.svg" />
                      </div>
                    </div>
                    <div :class="$style.div33">声音</div>
                  </div>
                </div>
              </div>
              <div :class="$style.speakerIcon">
                <img :class="$style.icon30" alt="" src="/-4.svg" />
              </div>
              <div :class="$style.inputVolumeControl">
                <div :class="$style.inputVolumeSlider">
                  <div :class="$style.inputVolumeBar">
                    <div :class="$style.div31">麦克风输入音量</div>
                    <div :class="$style.inputVolumeBarGraphics">
                      <img :class="$style.icon32" alt="" src="/-3.svg" />
                      <img
                        :class="$style.icon33"
                        loading="lazy"
                        alt=""
                        src="/-4-1.svg"
                      />
                      <div :class="$style.div35" />
                    </div>
                  </div>
                </div>
                <div :class="$style.volumeLevelBars">
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                  <img :class="$style.icon34" alt="" src="/-4.svg" />
                </div>
              </div>
            </div>
            <div :class="$style.noiseSuppression">
              <img :class="$style.icon59" alt="" src="/-56.svg" />
              <div :class="$style.switchContainer">
                <img
                  :class="$style.icon60"
                  loading="lazy"
                  alt=""
                  src="/-8-5.svg"
                />
                <div :class="$style.labelContainer">
                  <div :class="$style.ai">AI降噪</div>
                  <div :class="$style.toggleContainer"><Icon1 /></div>
                </div>
              </div>
              <div :class="$style.switchContainer1">
                <img
                  :class="$style.icon61"
                  loading="lazy"
                  alt=""
                  src="/-8-5.svg"
                />
                <div :class="$style.labelContainer">
                  <div :class="$style.div36">回声消除</div>
                  <div :class="$style.toggleContainer"><Icon2 /></div>
                </div>
              </div>
              <div :class="$style.microphoneBoost">
                <div :class="$style.div37">麦克风增强</div>
                <div :class="$style.boostToggle"><Icon2 /></div>
              </div>
            </div>
          </div>
          <img :class="$style.icon62" loading="lazy" alt="" src="/-5-1.svg" />
          <div :class="$style.appearance1">
            <h3 :class="$style.h3">外观设置</h3>
            <div :class="$style.theme">
              <div :class="$style.div38">切换主题模式</div>
              <div :class="$style.themeOptions">
                <img
                  :class="$style.icon63"
                  loading="lazy"
                  alt=""
                  src="/-5-3.svg"
                />
                <img
                  :class="$style.icon63"
                  loading="lazy"
                  alt=""
                  src="/-4-2.svg"
                />
              </div>
            </div>
          </div>
          <img :class="$style.icon62" loading="lazy" alt="" src="/-5-1.svg" />
          <div :class="$style.notifications">
            <h3 :class="$style.h3">通知设置</h3>
            <div :class="$style.notificationSettings">
              <div :class="$style.notificationToggles">
                <img :class="$style.icon66" alt="" src="/-62.svg" />
                <img
                  :class="$style.icon67"
                  loading="lazy"
                  alt=""
                  src="/-8-5.svg"
                />
                <img
                  :class="$style.icon67"
                  loading="lazy"
                  alt=""
                  src="/-8-5.svg"
                />
                <img
                  :class="$style.icon67"
                  loading="lazy"
                  alt=""
                  src="/-8-5.svg"
                />
              </div>
              <div :class="$style.soundToggle">
                <img :class="$style.icon70" alt="" src="/-59.svg" />
                <img
                  :class="$style.icon71"
                  loading="lazy"
                  alt=""
                  src="/-8-5.svg"
                />
              </div>
              <div :class="$style.messageNotifications" data-acc-group>
                <div :class="$style.notificationOptions">
                  <div :class="$style.div39">通知状态</div>
                  <div
                    :class="$style.optionContainer"
                    data-acc-item
                    data-acc-header
                    data-acc-original
                    @click="onAccordionHeaderClick"
                  >
                    <div :class="$style.container">
                      <div :class="$style.div40">消息提示</div>
                      <div :class="$style.toggleContainer"><Icon1 /></div>
                    </div>
                  </div>
                  <div
                    :class="$style.accordionItemMock"
                    data-acc-item
                    data-acc-open
                    @click="onAccordionHeaderClick"
                  >
                    <div
                      :class="$style.frame102Open"
                      data-acc-header
                      @click="onAccordionHeaderClick($event)"
                    >
                      <div :class="$style.div40">消息提示</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                      <div :class="$style.accordionContent" />
                    </div>
                    <div :class="$style.accordionContent1" data-acc-content>
                      <div :class="$style.accordionContentWrap">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse malesuada lacus ex, sit amet blandit leo
                        lobortis eget.
                      </div>
                    </div>
                  </div>
                  <div
                    :class="$style.optionContainer"
                    data-acc-item
                    data-acc-header
                    data-acc-original
                    @click="onAccordionHeaderClick"
                  >
                    <div :class="$style.container">
                      <div :class="$style.div40">私信通知</div>
                      <div :class="$style.toggleContainer"><Icon2 /></div>
                    </div>
                  </div>
                  <div
                    :class="$style.accordionItemMock"
                    data-acc-item
                    data-acc-open
                    @click="onAccordionHeaderClick"
                  >
                    <div
                      :class="$style.frame102Open"
                      data-acc-header
                      @click="onAccordionHeaderClick($event)"
                    >
                      <div :class="$style.div40">私信通知</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                      <div :class="$style.accordionContent" />
                    </div>
                    <div :class="$style.accordionContent1" data-acc-content>
                      <div :class="$style.accordionContentWrap">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse malesuada lacus ex, sit amet blandit leo
                        lobortis eget.
                      </div>
                    </div>
                  </div>
                </div>
                <div :class="$style.soundEffects">
                  <div :class="$style.div39">语音音效</div>
                  <div
                    :class="$style.channelEntry"
                    data-acc-item
                    data-acc-header
                    data-acc-original
                    @click="onAccordionHeaderClick"
                  >
                    <div :class="$style.entrySound">
                      <div :class="$style.div47">进入频道音效</div>
                      <div :class="$style.toggleContainer"><Icon2 /></div>
                    </div>
                  </div>
                  <div
                    :class="$style.accordionItemMock"
                    data-acc-item
                    data-acc-open
                    @click="onAccordionHeaderClick"
                  >
                    <div
                      :class="$style.frame102Open"
                      data-acc-header
                      @click="onAccordionHeaderClick($event)"
                    >
                      <div :class="$style.div47">进入频道音效</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                      <div :class="$style.accordionContent" />
                    </div>
                    <div :class="$style.accordionContent1" data-acc-content>
                      <div :class="$style.accordionContentWrap">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse malesuada lacus ex, sit amet blandit leo
                        lobortis eget.
                      </div>
                    </div>
                  </div>
                  <div
                    :class="$style.soundEffectOptions"
                    data-acc-item
                    data-acc-header
                    data-acc-original
                    @click="onAccordionHeaderClick"
                  >
                    <div :class="$style.entrySound">
                      <div :class="$style.div47">退出频道音效</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    :class="$style.accordionItemMock"
                    data-acc-item
                    data-acc-open
                    @click="onAccordionHeaderClick"
                  >
                    <div
                      :class="$style.frame102Open"
                      data-acc-header
                      @click="onAccordionHeaderClick($event)"
                    >
                      <div :class="$style.div47">退出频道音效</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                      <div :class="$style.accordionContent" />
                    </div>
                    <div :class="$style.accordionContent1" data-acc-content>
                      <div :class="$style.accordionContentWrap">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse malesuada lacus ex, sit amet blandit leo
                        lobortis eget.
                      </div>
                    </div>
                  </div>
                  <div
                    :class="$style.optionContainer"
                    data-acc-item
                    data-acc-header
                    data-acc-original
                    @click="onAccordionHeaderClick"
                  >
                    <div :class="$style.entrySound">
                      <div :class="$style.div47">他人进入频道</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    :class="$style.accordionItemMock"
                    data-acc-item
                    data-acc-open
                    @click="onAccordionHeaderClick"
                  >
                    <div
                      :class="$style.frame102Open"
                      data-acc-header
                      @click="onAccordionHeaderClick($event)"
                    >
                      <div :class="$style.div47">他人进入频道</div>
                      <div :class="$style.toggleContainer">
                        <div :class="$style.group">
                          <div :class="$style.div42" />
                          <Icon2 />
                        </div>
                      </div>
                      <div :class="$style.accordionContent" />
                    </div>
                    <div :class="$style.accordionContent1" data-acc-content>
                      <div :class="$style.accordionContentWrap">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse malesuada lacus ex, sit amet blandit leo
                        lobortis eget.
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  :class="$style.leaveChannel"
                  data-acc-item
                  data-acc-header
                  data-acc-original
                  @click="onAccordionHeaderClick"
                >
                  <div :class="$style.div47">他人离开频道</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div42" />
                      <Icon2 />
                    </div>
                  </div>
                </div>
                <div
                  :class="$style.accordionItemMock"
                  data-acc-item
                  data-acc-open
                  @click="onAccordionHeaderClick"
                >
                  <div
                    :class="$style.frame102Open5"
                    data-acc-header
                    @click="onAccordionHeaderClick($event)"
                  >
                    <div :class="$style.div47">他人离开频道</div>
                    <div :class="$style.toggleContainer">
                      <div :class="$style.group">
                        <div :class="$style.div42" />
                        <Icon2 />
                      </div>
                    </div>
                    <div :class="$style.accordionContent" />
                  </div>
                  <div :class="$style.accordionContent11" data-acc-content>
                    <div :class="$style.accordionContentWrap">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Suspendisse malesuada lacus ex, sit amet blandit leo
                      lobortis eget.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <img :class="$style.icon62" loading="lazy" alt="" src="/-5-1.svg" />
          <div :class="$style.updatesParent">
            <div :class="$style.updatesContent">
              <h3 :class="$style.h34">更新记录</h3>
              <div :class="$style.div62">版本更新记录，记录着我们的成长</div>
            </div>
            <div :class="$style.updateItemParent">
              <img :class="$style.icon73" alt="" src="/-67.svg" />
              <div :class="$style.updateItemContent">
                <div :class="$style.microphoneTest">
                  <div :class="$style.v10">2024.12.01更新记录（v1.0.1）</div>
                  <div :class="$style.updateItemBody">
                    <div :class="$style.div63">功能新增：</div>
                    <div :class="$style.updateItemFeatures">
                      <div :class="$style.updateItemFeaturesColumns">
                        <div :class="$style.updateItemFeaturesColumnsR">
                          <div :class="$style.div64" />
                        </div>
                        <div :class="$style.div65">描述新增功能</div>
                      </div>
                      <div :class="$style.updateItemFeaturesColumns">
                        <div :class="$style.updateItemFeaturesColumnsR">
                          <div :class="$style.div64" />
                        </div>
                        <div :class="$style.div65">描述新增功能</div>
                      </div>
                    </div>
                    <div :class="$style.div63">功能优化：</div>
                    <div :class="$style.updateItemFeatures">
                      <div :class="$style.updateItemFeaturesColumns">
                        <div :class="$style.updateItemFeaturesColumnsR">
                          <div :class="$style.div64" />
                        </div>
                        <div :class="$style.ui">升级UI样式</div>
                      </div>
                      <div :class="$style.updateItemFeaturesColumns">
                        <div :class="$style.updateItemFeaturesColumnsR">
                          <div :class="$style.div64" />
                        </div>
                        <div :class="$style.div6">优化布局</div>
                      </div>
                    </div>
                    <div :class="$style.div63">问题修复：</div>
                    <div :class="$style.updateItemFeatures">
                      <div :class="$style.updateItemFeaturesColumns">
                        <div :class="$style.updateItemFeaturesColumnsR">
                          <div :class="$style.div64" />
                        </div>
                        <div :class="$style.div74">修复了一些已知问题</div>
                      </div>
                      <div :class="$style.updateItemFeaturesColumns">
                        <div :class="$style.updateItemFeaturesColumnsR">
                          <div :class="$style.div64" />
                        </div>
                        <div :class="$style.div6">内容描述</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div :class="$style.microphoneTest">
                  <div :class="$style.v10">2024.11.15更新记录（v1.0.0）</div>
                  <div :class="$style.updateItemBody">
                    <div :class="$style.div63">功能新增：</div>
                    <div :class="$style.frameParent3">
                      <div :class="$style.updateItemFeaturesColumnsR">
                        <div :class="$style.div64" />
                      </div>
                      <div :class="$style.div65">描述新增功能</div>
                    </div>
                  </div>
                </div>
              </div>
              <div :class="$style.updatesScrollbar"><Component3 /></div>
            </div>
          </div>
          <img :class="$style.icon62" loading="lazy" alt="" src="/-5-1.svg" />
          <div :class="$style.helpFeedbackParent">
            <h3 :class="$style.h35">帮助与反馈</h3>
            <div :class="$style.helpFeedbackContent">
              <div :class="$style.div80">客服中心</div>
              <Component1
                divWidth="unset"
                prop="/-17-5.svg"
                bT="在线客服"
                bTWidth="unset"
                bTFlex="unset"
                bTMinWidth="57px"
              />
              <div :class="$style.div81">联系电话：12345678901</div>
              <div :class="$style.div82">工作时间：9:00 — 18:00</div>
            </div>
          </div>
          <div :class="$style.helpCenterParent">
            <div :class="$style.div4">帮助中心</div>
            <Component1
              divWidth="unset"
              prop="/-17-5.svg"
              bT="帮助中心"
              bTWidth="unset"
              bTFlex="unset"
              bTMinWidth="57px"
            />
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";
  import Privacy from "../components/Privacy.vue";
  import Component1 from "../components/Component1.vue";
  import DirectMessages from "../components/DirectMessages.vue";
  import Component2 from "../components/Component2.vue";
  import Icon1 from "../components/Icon1.vue";
  import Icon2 from "../components/Icon2.vue";
  import Component3 from "../components/Component3.vue";

  export default defineComponent({
    name: "Frame",
    components: {
      Privacy,
      Component1,
      DirectMessages,
      Component2,
      Icon1,
      Icon2,
      Component3,
    },
    methods: {
      onAccordionHeaderClick(event: Event) {
        const element = event.target as HTMLElement;

        const accItem: HTMLElement =
          element.closest("[data-acc-item]") || element;
        const accContent = accItem.querySelector(
          "[data-acc-content]"
        ) as HTMLElement;
        const isOpen = accItem.hasAttribute("data-acc-open");
        const nextOuterSibling =
          accItem?.nextElementSibling ||
          (accItem?.parentElement?.nextElementSibling as HTMLElement);
        const prevOuterSibling =
          accItem?.previousElementSibling ||
          (accItem?.parentElement?.previousElementSibling as HTMLElement);
        const siblingContainerAccItem = accItem?.hasAttribute(
          "data-acc-original"
        )
          ? accItem?.nextElementSibling ||
            nextOuterSibling?.querySelector("[data-acc-item]") ||
            nextOuterSibling
          : accItem?.previousElementSibling ||
            prevOuterSibling?.querySelector("[data-acc-item]") ||
            prevOuterSibling;
        const siblingAccItem =
          (siblingContainerAccItem?.querySelector(
            "[data-acc-item]"
          ) as HTMLElement) || siblingContainerAccItem;

        if (!siblingAccItem) return;
        const originalDisplay = "flex";
        const siblingDisplay = "flex";

        const openStyleObject = {
          "grid-template-rows": "1fr",
        };
        const closeStyleObject = {
          "padding-top": "0px",
          "padding-bottom": "0px",
          "margin-bottom": "0px",
          "margin-top": "0px",
          "grid-template-rows": "0fr",
        };

        function applyStyles(
          element: HTMLElement,
          styleObject: Record<string, string>
        ) {
          Object.assign(element.style, styleObject);
        }

        function removeStyles(
          element: HTMLElement,
          styleObject: Record<string, string>
        ) {
          Object.keys(styleObject).forEach((key) => {
            element?.style.removeProperty(key);
          });
        }

        if (isOpen) {
          removeStyles(accContent, openStyleObject);
          applyStyles(accContent, closeStyleObject);

          setTimeout(() => {
            if (accItem) {
              accItem.style.display = "none";
              siblingAccItem.style.display = siblingDisplay;
            }
          }, 100);
        } else {
          if (accItem) {
            accItem.style.display = "none";
            siblingAccItem.style.display = originalDisplay;
          }
          const siblingAccContent = siblingAccItem?.querySelector(
            "[data-acc-content]"
          ) as HTMLElement;
          setTimeout(() => {
            removeStyles(siblingAccContent, closeStyleObject);
            applyStyles(siblingAccContent, openStyleObject);
          }, 1);
        }
      },
    },
  });
</script>
<style module>
  .div2 {
    height: 48px;
    width: 204px;
    position: relative;
    background-color: var(--color-darkslategray-300);
    display: none;
  }
  .div3 {
    height: 28px;
    width: 184px;
    position: relative;
    border-radius: var(--br-9xs);
    background-color: var(--color-gray-200);
    display: none;
  }
  .icon {
    height: 20px;
    width: 20px;
    position: relative;
    object-fit: cover;
    min-height: 20px;
    z-index: 2;
  }
  .a {
    text-decoration: none;
    position: relative;
    color: inherit;
    display: inline-block;
    min-width: 29px;
    z-index: 2;
  }
  .sidebarTopOptions {
    flex: 1;
    border-radius: var(--br-9xs);
    background-color: var(--color-gray-200);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs);
    gap: 4px;
    z-index: 1;
  }
  .div1 {
    align-self: stretch;
    background-color: var(--color-darkslategray-300);
    overflow: hidden;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-3xs);
    z-index: 2;
  }
  .icon1 {
    width: 204px;
    height: 1286px;
    position: relative;
    display: none;
    z-index: 0;
  }
  .hoverIcon {
    width: 22px;
    height: 22px;
    position: absolute;
    margin: 0 !important;
    top: 176px;
    right: 30px;
    object-fit: cover;
    z-index: 2;
  }
  .div4 {
    position: relative;
    display: inline-block;
    min-width: 49px;
    z-index: 1;
  }
  .accountSetting {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-6xs) 0px var(--padding-5xs);
    font-size: var(--font-size-xs);
    color: var(--color-gray-100);
  }
  .div5 {
    height: 36px;
    width: 184px;
    position: relative;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-100);
    display: none;
  }
  .div6 {
    position: relative;
    display: inline-block;
    min-width: 57px;
    z-index: 2;
  }
  .settingOptions {
    align-self: stretch;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-100);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-5xs) var(--padding-5xs) var(--padding-3xs);
    z-index: 1;
    color: var(--color-white);
  }
  .div7 {
    height: 36px;
    width: 184px;
    position: relative;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-200);
    display: none;
  }
  .settingOptions1 {
    align-self: stretch;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-200);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-5xs) var(--padding-5xs) var(--padding-3xs);
    z-index: 1;
  }
  .div9 {
    position: relative;
    display: inline-block;
    min-width: 57px;
    z-index: 1;
  }
  .appearance {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-6xs) 0px var(--padding-5xs);
  }
  .settings {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 9px;
  }
  .icon2 {
    align-self: stretch;
    height: 1px;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    z-index: 1;
  }
  .div14 {
    position: relative;
    color: #f74c31;
    display: inline-block;
    min-width: 57px;
    z-index: 1;
  }
  .supportOptions {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-smi);
  }
  .support {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-5xs);
  }
  .account {
    align-self: stretch;
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-3xs) var(--padding-3xs) 790px;
    position: relative;
    gap: var(--gap-lg);
  }
  .leftSidebar {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
  }
  .leftSidebarWrapper {
    width: 204px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 49px 0px 0px;
    box-sizing: border-box;
  }
  .icon5 {
    width: 660px;
    position: relative;
    border-radius: var(--br-3xs) var(--br-3xs) 0px 0px;
    max-height: 100%;
    object-fit: cover;
    display: none;
    max-width: 100%;
  }
  .div15 {
    align-self: stretch;
    height: 3570px;
    position: relative;
    background-color: var(--color-darkslategray-200);
    display: none;
  }
  .icon6 {
    align-self: stretch;
    height: 49px;
    position: sticky;
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    object-fit: cover;
    top: 0;
    z-index: 99;
  }
  .a1 {
    text-decoration: none;
    width: 81px;
    height: 28px;
    position: relative;
    font-weight: 600;
    color: inherit;
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div16 {
    width: 660px;
    height: 400px;
    position: relative;
    border-radius: var(--br-base);
    background-color: var(--color-gray-200);
    display: none;
    max-width: 100%;
  }
  .div17 {
    width: 37px;
    height: 25px;
    position: relative;
    font-weight: 600;
    display: inline-block;
    flex-shrink: 0;
    z-index: 2;
  }
  .userName {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 2px 0px 0px;
  }
  .backupItems {
    width: 510px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .icon7 {
    height: 300px;
    width: 620px;
    position: relative;
    border-radius: var(--br-5xs);
    display: none;
    max-width: 100%;
  }
  .div18 {
    position: relative;
    display: inline-block;
    min-width: 25px;
    z-index: 3;
  }
  .div19 {
    position: relative;
    font-size: var(--font-size-base);
    color: var(--color-white);
    display: inline-block;
    min-width: 33px;
    z-index: 3;
  }
  .itemOptionNames {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xs);
  }
  .div20 {
    position: relative;
    display: inline-block;
    min-width: 49px;
    z-index: 3;
  }
  .div21 {
    position: relative;
    font-size: var(--font-size-base);
    color: var(--color-white);
    z-index: 3;
  }
  .itemOptionNames1 {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xs);
  }
  .div23 {
    position: relative;
    font-size: var(--font-size-base);
    color: var(--color-gray-100);
    z-index: 3;
  }
  .div24 {
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 3;
  }
  .itemOptions {
    width: 208px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 26px;
  }
  .itemButtons {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 43px;
  }
  .backupItemsDetails {
    align-self: stretch;
    border-radius: var(--br-5xs);
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    padding: var(--padding-xl) var(--padding-xl) 22px;
    box-sizing: border-box;
    max-width: 100%;
    gap: var(--gap-xl);
    z-index: 2;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .userDetails {
    position: absolute;
    top: 30px;
    left: 0px;
    border-radius: var(--br-base);
    background-color: var(--color-gray-200);
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    padding: var(--padding-base) var(--padding-xl) var(--padding-xl);
    box-sizing: border-box;
    gap: var(--gap-17xl);
    max-width: 100%;
    z-index: 1;
  }
  .div27 {
    position: absolute;
    top: 0px;
    left: 0px;
    border-radius: 50%;
    background-color: var(--color-gray-300);
    width: 100%;
    height: 100%;
  }
  .icon8 {
    position: absolute;
    width: calc(100% - 10px);
    top: 5px;
    right: 5px;
    left: 5px;
    border-radius: 40px;
    max-width: 100%;
    overflow: hidden;
    height: 80px;
    object-fit: cover;
    z-index: 1;
  }
  .div28 {
    position: absolute;
    top: 67px;
    left: 67px;
    border-radius: 50%;
    background-color: #52c41a;
    border: 0px solid var(--color-gray-300);
    box-sizing: border-box;
    width: 25px;
    height: 25px;
    z-index: 3;
  }
  .avatarShapes {
    height: 90px;
    flex: 1;
    position: relative;
  }
  .div26 {
    position: absolute;
    top: 0px;
    left: 30px;
    width: 90px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    z-index: 2;
  }
  .userBackup {
    align-self: stretch;
    height: 430px;
    position: relative;
    max-width: 100%;
    font-size: 18px;
  }
  .dataBackup {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .div29 {
    position: relative;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
    color: var(--color-darkgray);
    display: inline-block;
    min-width: 25px;
    z-index: 1;
  }
  .personalBackupDetails {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 23px;
    max-width: 100%;
  }
  .icon9 {
    align-self: stretch;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 1;
  }
  .personalBackup {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-21xl);
    max-width: 100%;
  }
  .backupDetails {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) 0px 0px;
    box-sizing: border-box;
    min-width: 429px;
    max-width: 100%;
  }
  .icon10 {
    height: 36px;
    width: 36px;
    position: relative;
    object-fit: cover;
    z-index: 1;
  }
  .backupOptions {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: var(--gap-21xl);
    max-width: 100%;
  }
  .h3 {
    margin: 0;
    width: 81px;
    height: 28px;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div30 {
    position: relative;
    display: inline-block;
    min-width: 121px;
    z-index: 1;
  }
  .icon11 {
    position: absolute;
    top: 80px;
    left: 0px;
    border-radius: var(--br-9xs);
    width: 660px;
    height: 1px;
    z-index: 1;
  }
  .friendRequestDropdown {
    align-self: stretch;
    height: 81px;
    position: relative;
    max-width: 100%;
  }
  .friendRequests {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    max-width: 100%;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .privacySettings {
    width: 660px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 22px;
    max-width: 100%;
  }
  .h31 {
    margin: 0;
    align-self: stretch;
    flex: 1;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    flex-shrink: 0;
    z-index: 1;
  }
  .voiceSettingHeader {
    width: 80px;
    height: 34px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px 6px;
    box-sizing: border-box;
    font-size: var(--font-size-xl);
    font-family: var(--font-abeezee);
  }
  .div31 {
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 1;
  }
  .icon12 {
    align-self: stretch;
    height: 14px;
    position: relative;
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    z-index: 1;
  }
  .volumeSlider {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 27px;
    min-width: 208px;
  }
  .micInputParent {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    padding: 0px 0px var(--padding-3xs);
    gap: var(--gap-xl);
    color: var(--color-darkgray);
  }
  .div32 {
    position: relative;
    display: inline-block;
    min-width: 61px;
    z-index: 1;
  }
  .testButtonWrapper {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-xs) 0px 0px;
  }
  .icon13 {
    align-self: stretch;
    width: 5px;
    position: relative;
    border-radius: var(--br-5xs);
    max-height: 100%;
    min-height: 20px;
    z-index: 1;
  }
  .visualizerBars {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
  }
  .soundVisualizer {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) 0px 0px;
    box-sizing: border-box;
    min-width: 209px;
  }
  .icon30 {
    width: 5px;
    height: 20px;
    position: relative;
    border-radius: var(--br-5xs);
    z-index: 1;
  }
  .activeBar {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) 0px 0px;
  }
  .testButtonContainer {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
  }
  .div33 {
    position: relative;
    display: inline-block;
    min-width: 25px;
    z-index: 1;
  }
  .testButtonContainerParent {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xl);
  }
  .microphoneTest {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
  }
  .speakerDropdown {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xl);
    min-width: 210px;
    max-width: 100%;
  }
  .speakerIcon {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 126px 0px 0px;
  }
  .icon32 {
    align-self: stretch;
    width: 320px;
    position: relative;
    border-radius: var(--br-5xs);
    max-height: 100%;
    display: none;
    min-height: 8px;
    z-index: 0;
  }
  .icon33 {
    height: 8px;
    width: 282px;
    position: relative;
    border-radius: var(--br-5xs);
    z-index: 2;
  }
  .div35 {
    height: 22px;
    width: 22px;
    position: absolute;
    margin: 0 !important;
    top: calc(50% - 7px);
    right: 23px;
    border-radius: 50%;
    background-color: var(--color-royalblue);
    border: 0px solid var(--color-white);
    box-sizing: border-box;
    z-index: 3;
  }
  .inputVolumeBarGraphics {
    align-self: stretch;
    border-radius: var(--br-5xs);
    background-color: var(--color-darkslategray-100);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 38px 0px 0px;
    position: relative;
    z-index: 1;
  }
  .inputVolumeBar {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-11xl);
  }
  .inputVolumeSlider {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-end;
    padding: 0px var(--padding-12xs) 0px 0px;
  }
  .icon34 {
    align-self: stretch;
    width: 5px;
    position: relative;
    border-radius: var(--br-5xs);
    max-height: 100%;
    min-height: 20px;
    z-index: 1;
  }
  .volumeLevelBars {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: center;
    gap: var(--gap-5xs);
  }
  .inputVolumeControl {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: 73px;
    min-width: 209px;
    max-width: 100%;
  }
  .speakerDropdownParent {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: var(--gap-7xs);
    max-width: 100%;
    color: var(--color-darkgray);
  }
  .icon59 {
    width: 660px;
    height: 163px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .icon60 {
    position: absolute;
    top: 38px;
    left: 0px;
    border-radius: var(--br-9xs);
    width: 628px;
    height: 1px;
    z-index: 2;
  }
  .ai {
    position: relative;
    display: inline-block;
    min-width: 44px;
    flex-shrink: 0;
    z-index: 2;
  }
  .toggleContainer {
    height: 21px;
    width: 40px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-12xs) 0px 0px;
    box-sizing: border-box;
  }
  .labelContainer {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .switchContainer {
    align-self: stretch;
    height: 39px;
    position: relative;
    max-width: 100%;
  }
  .icon61 {
    position: absolute;
    top: 37px;
    left: 0px;
    border-radius: var(--br-9xs);
    width: 628px;
    height: 1px;
    z-index: 2;
  }
  .div36 {
    position: relative;
    display: inline-block;
    min-width: 65px;
    flex-shrink: 0;
    z-index: 2;
  }
  .switchContainer1 {
    align-self: stretch;
    height: 38px;
    position: relative;
    max-width: 100%;
  }
  .div37 {
    position: relative;
    display: inline-block;
    min-width: 81px;
    z-index: 2;
  }
  .boostToggle {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-12xs) 0px 0px;
  }
  .microphoneBoost {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gap-xl);
  }
  .noiseSuppression {
    align-self: stretch;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-base) var(--padding-base) 17px;
    box-sizing: border-box;
    gap: 16px;
    max-width: 100%;
    z-index: 1;
    font-size: var(--font-size-base);
  }
  .voiceSettings {
    width: 661px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    max-width: 100%;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
  }
  .icon62 {
    width: 660px;
    position: relative;
    border-radius: var(--br-9xs);
    max-height: 100%;
    max-width: 100%;
    z-index: 1;
  }
  .div38 {
    position: relative;
    display: inline-block;
    min-width: 73px;
    z-index: 1;
  }
  .icon63 {
    align-self: stretch;
    flex: 1;
    position: relative;
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    min-width: 117px;
    min-height: 90px;
    z-index: 1;
  }
  .themeOptions {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: var(--gap-xl);
  }
  .theme {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .appearance1 {
    width: 380px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .icon66 {
    width: 660px;
    height: 218px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .icon67 {
    align-self: stretch;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 2;
  }
  .notificationToggles {
    position: absolute;
    top: 194px;
    left: 0px;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    width: 660px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-35xl) var(--padding-base);
    box-sizing: border-box;
    gap: 53.5px;
    max-width: 100%;
    z-index: 1;
  }
  .icon70 {
    height: 109px;
    width: 660px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .icon71 {
    flex: 1;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 2;
  }
  .soundToggle {
    position: absolute;
    top: 32px;
    left: 0px;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    width: 660px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-35xl) var(--padding-base);
    box-sizing: border-box;
    max-width: 100%;
    z-index: 1;
  }
  .div39 {
    width: 49px;
    height: 15px;
    position: relative;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div40 {
    height: 20px;
    width: 65px;
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    z-index: 2;
  }
  .optionContainer {
    width: 644px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px 0px var(--padding-base);
    box-sizing: border-box;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .div42 {
    width: 40px;
    position: relative;
    border-radius: var(--br-2xs);
    background-color: var(--color-darkslategray-200);
    border: 2px solid var(--color-darkgray);
    box-sizing: border-box;
    height: 20px;
    display: none;
  }
  .group {
    width: 40px;
    height: 20px;
    border-radius: var(--br-2xs);
    background-color: var(--color-darkslategray-200);
    border: 2px solid var(--color-darkgray);
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    z-index: 2;
  }
  .accordionContent {
    position: relative;
    color: transparent;
    display: none;
  }
  .frame102Open {
    width: 628px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    cursor: pointer;
  }
  .accordionContentWrap {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    overflow: hidden;
  }
  .accordionContent1 {
    width: 628px;
    display: grid;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    cursor: default;
    grid-template-rows: 0fr;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
  .accordionContent1.accordion__open {
    grid-template-rows: 1fr;
  }
  .accordionContent1.accordion__close {
    grid-template-rows: 0fr;
  }
  .accordionItemMock {
    width: 628px;
    display: none;
    flex-direction: column;
  }
  .container {
    height: 21px;
    width: 628px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-505xl);
  }
  .notificationOptions {
    width: 644px;
    height: 131px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-6xs);
    box-sizing: border-box;
    gap: 33.5px;
  }
  .div47 {
    height: 20px;
    width: 97px;
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    z-index: 2;
  }
  .entrySound {
    height: 21px;
    width: 628px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
  }
  .channelEntry {
    width: 644px;
    height: 25px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-9xs) var(--padding-base);
    box-sizing: border-box;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .soundEffectOptions {
    width: 644px;
    height: 24px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-10xs) var(--padding-base);
    box-sizing: border-box;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .soundEffects {
    width: 644px;
    height: 175px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-11xl);
  }
  .leaveChannel {
    width: 628px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .frame102Open5 {
    width: 628px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
    cursor: pointer;
  }
  .accordionContent11 {
    width: 628px;
    display: grid;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
    cursor: default;
    grid-template-rows: 0fr;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
  .accordionContent11.accordion__open {
    grid-template-rows: 1fr;
  }
  .accordionContent11.accordion__close {
    grid-template-rows: 0fr;
  }
  .messageNotifications {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 644px;
    height: 395px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: 34px;
  }
  .notificationSettings {
    align-self: stretch;
    height: 412px;
    position: relative;
    max-width: 100%;
    font-size: var(--font-size-base);
    font-family: var(--font-abel);
  }
  .notifications {
    width: 660px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .h34 {
    margin: 0;
    width: 81px;
    flex: 1;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    display: inline-block;
    z-index: 1;
  }
  .div62 {
    position: relative;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
    color: var(--color-darkgray);
    z-index: 1;
  }
  .updatesContent {
    height: 63px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
  }
  .icon73 {
    height: 409px;
    width: 660px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .v10 {
    align-self: stretch;
    position: relative;
    z-index: 2;
  }
  .div63 {
    position: relative;
    display: inline-block;
    min-width: 71px;
    z-index: 2;
  }
  .div64 {
    width: 4px;
    height: 4px;
    position: relative;
    border-radius: 50%;
    background-color: var(--color-white);
    z-index: 2;
  }
  .updateItemFeaturesColumnsR {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-5xs) 0px 0px;
  }
  .div65 {
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 2;
  }
  .updateItemFeaturesColumns {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
  }
  .updateItemFeatures {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-7xs);
    color: var(--color-white);
  }
  .ui {
    position: relative;
    display: inline-block;
    min-width: 68px;
    z-index: 2;
  }
  .div74 {
    position: relative;
    display: inline-block;
    min-width: 127px;
    z-index: 2;
  }
  .updateItemBody {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xs);
    font-size: var(--font-size-sm);
    color: var(--color-gray-100);
  }
  .frameParent3 {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
    color: var(--color-white);
  }
  .updateItemContent {
    width: 205px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 42px;
  }
  .updatesScrollbar {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    padding: 0px 0px var(--padding-12xs);
  }
  .updateItemParent {
    align-self: stretch;
    flex: 1;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    padding: var(--padding-5xs) var(--padding-9xs) var(--padding-6xs)
      var(--padding-base);
    box-sizing: border-box;
    max-width: 100%;
    gap: var(--gap-xl);
    z-index: 1;
    font-size: var(--font-size-base);
    font-family: var(--font-abel);
  }
  .updatesParent {
    width: 660px;
    height: 489px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 17px;
    max-width: 100%;
  }
  .h35 {
    margin: 0;
    width: 101px;
    height: 28px;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div80 {
    position: relative;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    display: inline-block;
    min-width: 49px;
    z-index: 1;
  }
  .div81 {
    position: relative;
    z-index: 1;
  }
  .div82 {
    position: relative;
    white-space: nowrap;
    z-index: 1;
  }
  .helpFeedbackContent {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 13.3px;
    font-size: var(--font-size-base);
    font-family: var(--font-abel);
  }
  .helpFeedbackParent {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
  }
  .helpCenterParent {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .backupStatusOptions {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 40.2px;
    max-width: 100%;
  }
  .backupStatus {
    width: 816px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 40px;
    box-sizing: border-box;
    max-width: 100%;
    text-align: left;
    font-size: var(--font-size-xl);
    color: var(--color-white);
    font-family: var(--font-abeezee);
  }
  .sidebarBottom {
    flex: 1;
    background-color: var(--color-darkslategray-200);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px 316px;
    box-sizing: border-box;
    gap: 48px;
    max-width: calc(100% - 204px);
  }
  .div {
    width: 100%;
    position: relative;
    background-color: var(--color-darkslategray-300);
    overflow: hidden;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px 0px 116px;
    box-sizing: border-box;
    line-height: normal;
    letter-spacing: normal;
    text-align: left;
    font-size: var(--font-size-sm);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }

  @media screen and (max-width: 1200px) {
    .account {
      padding-top: var(--padding-xl);
      padding-bottom: 513px;
      box-sizing: border-box;
    }

    .leftSidebarWrapper {
      padding-top: 32px;
      box-sizing: border-box;
    }

    .sidebarBottom {
      padding-bottom: 133px;
      box-sizing: border-box;
    }
  }
  @media screen and (max-width: 1050px) {
    .leftSidebarWrapper {
      display: none;
    }

    .sidebarBottom {
      max-width: 100%;
    }
  }
  @media screen and (max-width: 750px) {
    .account {
      padding-bottom: 333px;
      box-sizing: border-box;
    }

    .leftSidebarWrapper {
      padding-top: 21px;
      box-sizing: border-box;
    }

    .backupItemsDetails {
      flex-wrap: wrap;
    }

    .userDetails {
      gap: var(--gap-lg);
    }

    .personalBackup {
      gap: var(--gap-xl);
    }

    .backupDetails {
      min-width: 100%;
    }

    .backupOptions {
      gap: var(--gap-xl);
    }

    .backupStatusOptions {
      gap: var(--gap-xl);
    }

    .sidebarBottom {
      gap: var(--gap-5xl);
      padding-bottom: 86px;
      box-sizing: border-box;
    }

    .div {
      padding-left: 58px;
      box-sizing: border-box;
    }
  }
  @media screen and (max-width: 450px) {
    .a1 {
      font-size: var(--font-size-base);
    }

    .backupItems {
      flex-wrap: wrap;
    }

    .userBackup {
      height: auto;
      min-height: 430;
    }

    .h3 {
      font-size: var(--font-size-base);
    }

    .h31 {
      font-size: var(--font-size-base);
    }

    .testButtonContainer {
      flex-wrap: wrap;
    }

    .icon34 {
      width: 100%;
      height: 5px;
    }

    .volumeLevelBars {
      flex-wrap: wrap;
    }

    .inputVolumeControl {
      gap: var(--gap-17xl);
    }

    .labelContainer {
      flex-wrap: wrap;
    }

    .switchContainer {
      height: auto;
      min-height: 39;
    }

    .switchContainer1 {
      height: auto;
      min-height: 38;
    }

    .microphoneBoost {
      flex-wrap: wrap;
    }

    .h34 {
      font-size: var(--font-size-base);
    }

    .h35 {
      font-size: var(--font-size-base);
    }

    .div {
      padding-left: var(--padding-xl);
      box-sizing: border-box;
    }
  }
</style>
