SQUIDSTATS_SOURCE?=	${.CURDIR}/../../../../
APP_DEST=		${DESTDIR}${LOCALBASE}/share/squidstats
SQUIDSTATS_VENDOR?=
VENDOR_DEST=		${APP_DEST}/vendor
APP_FILES=		app.py config.py manage_db.py alembic.ini babel.cfg \
			requirements.txt alembic database parsers routes \
			services static templates tools translations utils

install:
	@test -f ${SQUIDSTATS_SOURCE}/app.py || \
	    (echo "SQUIDSTATS_SOURCE must point to a SquidStats checkout" >&2; exit 1)
	@mkdir -p ${APP_DEST}
	@cd ${SQUIDSTATS_SOURCE} && \
	    tar -cf - ${APP_FILES} | tar -C ${APP_DEST} -xf -
.if defined(SQUIDSTATS_VENDOR) && !empty(SQUIDSTATS_VENDOR)
	@test -f ${SQUIDSTATS_VENDOR}/flask/__init__.py || \
	    (echo "SQUIDSTATS_VENDOR does not contain Flask" >&2; exit 1)
	@mkdir -p ${VENDOR_DEST}
	@cd ${SQUIDSTATS_VENDOR} && tar -cf - . | \
	    tar -C ${VENDOR_DEST} -xf -
.endif

plist:
	@find ${APP_DEST} -type f -print | \
	    sed 's|^${DESTDIR}||'
